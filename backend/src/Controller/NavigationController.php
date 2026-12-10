<?php
declare(strict_types=1);
namespace App\Controller;
use App\Navigation\NavigationSettings;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/navigation')]
final readonly class NavigationController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,private NavigationSettings $settings){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
 #[Route('',methods:['GET'])]
 public function list(Request $request):JsonResponse
 {
  if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
  $items=[];
  foreach($this->settings->defaults() as $key=>$value)$items[$key]=['draft'=>$value,'published'=>null,'revision'=>0];
  foreach($this->db->fetchAllAssociative('SELECT locale,slug,draft,published,revision FROM cms_navigation') as $row){
   $key=$row['locale'].'/'.$row['slug'];if(!isset($items[$key]))continue;
   $items[$key]=['draft'=>json_decode($row['draft'],true,32,JSON_THROW_ON_ERROR),'published'=>$row['published']===null?null:json_decode($row['published'],true,32,JSON_THROW_ON_ERROR),'revision'=>(int)$row['revision']];
  }
  return $this->json(['items'=>$items]);
 }
 #[Route('/{locale}/{slug}',methods:['PUT'])]
 public function save(Request $request,string $locale,string $slug):JsonResponse
 {
  $actor=$this->auth->authenticate($request);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if(!$actor->canEdit())return $this->json(['error'=>'forbidden'],403);
  $default=$this->settings->defaults()[$locale.'/'.$slug]??null;
  if(!$default)return $this->json(['error'=>'unknown_navigation'],404);
  if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>32768)return $this->json(['error'=>'invalid_request'],400);
  try{$body=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);$draft=$this->settings->validate($body['settings']??null);}catch(\JsonException|\InvalidArgumentException){return $this->json(['error'=>'invalid_fields'],422);}
  $publish=$body['publish']??false;$revision=$body['revision']??null;
  if(!is_bool($publish)||!is_int($revision))return $this->json(['error'=>'invalid_revision'],422);
  if($publish&&$actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  return $this->db->transactional(function()use($actor,$locale,$slug,$default,$draft,$publish,$revision){
   $this->db->executeStatement('INSERT INTO cms_navigation (locale,slug,draft,published,revision,updated_by,updated_at) VALUES (?,?,?,NULL,0,?,UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE slug=slug',[$locale,$slug,json_encode($default,JSON_THROW_ON_ERROR),$actor->username]);
   $row=$this->db->fetchAssociative('SELECT published,revision FROM cms_navigation WHERE locale=? AND slug=? FOR UPDATE',[$locale,$slug]);
   if((int)$row['revision']!==$revision)return $this->json(['error'=>'revision_conflict'],409);
   $published=$publish?$draft:($row['published']===null?null:json_decode($row['published'],true,32,JSON_THROW_ON_ERROR));
   $this->db->update('cms_navigation',['draft'=>json_encode($draft,JSON_THROW_ON_ERROR),'published'=>$published===null?null:json_encode($published,JSON_THROW_ON_ERROR),'revision'=>$revision+1,'updated_by'=>$actor->username,'updated_at'=>gmdate('Y-m-d H:i:s')],['locale'=>$locale,'slug'=>$slug]);
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>$publish?'nav_publish':'nav_draft','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);
   return $this->json(['draft'=>$draft,'published'=>$published,'revision'=>$revision+1]);
  });
 }
}
