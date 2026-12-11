<?php
declare(strict_types=1);
namespace App\Controller;
use App\Blog\BlogSettings;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/blog')]
final readonly class BlogController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,private BlogSettings $settings){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
 #[Route('',methods:['GET'])]
 public function list(Request $request):JsonResponse
 {
  if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
  $items=[];
  foreach($this->settings->defaults() as $key=>$value)$items[$key]=['draft'=>$value,'published'=>null,'revision'=>0];
  foreach($this->db->fetchAllAssociative('SELECT locale,slug,draft,published,revision FROM cms_blog') as $row){
   $key=$row['locale'].'/'.$row['slug'];
   $items[$key]=['draft'=>json_decode($row['draft'],true,32,JSON_THROW_ON_ERROR),'published'=>$row['published']===null?null:json_decode($row['published'],true,32,JSON_THROW_ON_ERROR),'revision'=>(int)$row['revision']];
  }
  return $this->json(['items'=>$items]);
 }
 #[Route('',methods:['POST'])]
 public function create(Request $request):JsonResponse{
  $actor=$this->auth->authenticate($request);if(!$actor)return $this->json(['error'=>'unauthorized'],401);if(!$actor->canEdit())return $this->json(['error'=>'forbidden'],403);
  if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>196608)return $this->json(['error'=>'invalid_request'],400);
  try{$body=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);$slug=$body['slug']??null;if(!is_string($slug)||!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D',$slug)||strlen($slug)>64)throw new \InvalidArgumentException('Invalid slug');$category=$this->settings->category($body['category']??null);$drafts=[];foreach(['en','de','fr'] as $locale){$draft=$this->settings->validate($body['translations'][$locale]??null);$draft['category']=$category;$drafts[$locale]=$draft;}}catch(\JsonException|\InvalidArgumentException){return $this->json(['error'=>'invalid_fields'],422);}
  foreach(['en','de','fr'] as $locale)if(isset($this->settings->defaults()[$locale.'/'.$slug]))return $this->json(['error'=>'duplicate_slug'],409);
  // Serialize creation to enforce the bounded catalog size. Connection-scoped lock is released in finally.
  if((int)$this->db->fetchOne("SELECT GET_LOCK('enterprise_cms_blog_create',5)")!==1)return $this->json(['error'=>'busy'],409);
  try{return $this->db->transactional(function()use($actor,$slug,$drafts){
   if($this->db->fetchOne('SELECT 1 FROM cms_blog WHERE slug=? LIMIT 1',[$slug]))return $this->json(['error'=>'duplicate_slug'],409);
   if((int)$this->db->fetchOne('SELECT COUNT(DISTINCT slug) FROM cms_blog')>=27)return $this->json(['error'=>'article_limit'],422);
   foreach($drafts as $locale=>$draft)$this->db->insert('cms_blog',['locale'=>$locale,'slug'=>$slug,'draft'=>json_encode($draft,JSON_THROW_ON_ERROR),'published'=>null,'revision'=>1,'updated_by'=>$actor->username,'updated_at'=>gmdate('Y-m-d H:i:s')]);
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>'blog_create','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);return $this->json(['slug'=>$slug],201);
  });}finally{$this->db->fetchOne("SELECT RELEASE_LOCK('enterprise_cms_blog_create')");}
 }
 #[Route('/{locale}/{slug}',methods:['PUT'])]
 public function save(Request $request,string $locale,string $slug):JsonResponse
 {
  $actor=$this->auth->authenticate($request);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if(!$actor->canEdit())return $this->json(['error'=>'forbidden'],403);
  if(!in_array($locale,['en','de','fr'],true)||strlen($slug)>64||!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D',$slug))return $this->json(['error'=>'unknown_article'],404);
  $default=$this->settings->defaults()[$locale.'/'.$slug]??null;
  if(!$default){$existing=$this->db->fetchOne('SELECT draft FROM cms_blog WHERE locale=? AND slug=?',[$locale,$slug]);if($existing===false)return $this->json(['error'=>'unknown_article'],404);$default=json_decode($existing,true,32,JSON_THROW_ON_ERROR);}
  if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>65536)return $this->json(['error'=>'invalid_request'],400);
  try{$body=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);$draft=$this->settings->validate($body['settings']??null);}catch(\JsonException|\InvalidArgumentException){return $this->json(['error'=>'invalid_fields'],422);}
  if(isset($default['category']))$draft['category']=$default['category'];else unset($draft['category']);
  $publish=$body['publish']??false;$revision=$body['revision']??null;
  if(!is_bool($publish)||!is_int($revision))return $this->json(['error'=>'invalid_revision'],422);
  if($publish&&$actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  return $this->db->transactional(function()use($actor,$locale,$slug,$default,$draft,$publish,$revision){
   $this->db->executeStatement('INSERT INTO cms_blog (locale,slug,draft,published,revision,updated_by,updated_at) VALUES (?,?,?,NULL,0,?,UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE slug=slug',[$locale,$slug,json_encode($default,JSON_THROW_ON_ERROR),$actor->username]);
   $row=$this->db->fetchAssociative('SELECT published,revision FROM cms_blog WHERE locale=? AND slug=? FOR UPDATE',[$locale,$slug]);
   if((int)$row['revision']!==$revision)return $this->json(['error'=>'revision_conflict'],409);
   $published=$publish?$draft:($row['published']===null?null:json_decode($row['published'],true,32,JSON_THROW_ON_ERROR));
   $this->db->update('cms_blog',['draft'=>json_encode($draft,JSON_THROW_ON_ERROR),'published'=>$published===null?null:json_encode($published,JSON_THROW_ON_ERROR),'revision'=>$revision+1,'updated_by'=>$actor->username,'updated_at'=>gmdate('Y-m-d H:i:s')],['locale'=>$locale,'slug'=>$slug]);
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>$publish?'blog_publish':'blog_draft','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);
   return $this->json(['draft'=>$draft,'published'=>$published,'revision'=>$revision+1]);
  });
 }
}
