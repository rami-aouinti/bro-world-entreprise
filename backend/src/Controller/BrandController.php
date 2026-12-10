<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/brand')]
final readonly class BrandController
{
 public const SLOTS=['brand','favicon','commerce','shopware','crm','workspace','helpdesk','connect','hero'];
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
 #[Route('',methods:['GET'])]
 public function get(Request $request):JsonResponse
 {
  if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
  return $this->json(['slots'=>self::SLOTS,'assignments'=>$this->db->fetchAllAssociative('SELECT slot,media_id FROM cms_brand ORDER BY slot')]);
 }
 #[Route('/{slot}',methods:['PUT'])]
 public function save(Request $request,string $slot):JsonResponse
 {
  $actor=$this->auth->authenticate($request);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  if(!in_array($slot,self::SLOTS,true))return $this->json(['error'=>'invalid_slot'],404);
  if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>1024)return $this->json(['error'=>'invalid_request'],400);
  try{$data=json_decode($request->getContent(),true,8,JSON_THROW_ON_ERROR);}catch(\JsonException){return $this->json(['error'=>'invalid_json'],400);}
  if(!is_array($data)||!array_key_exists('mediaId',$data))return $this->json(['error'=>'invalid_media'],422);
  $id=$data['mediaId'];
  if($id!==null&&(!is_string($id)||!preg_match('/^[a-f0-9]{32}$/D',$id)))return $this->json(['error'=>'invalid_media'],422);
  if($id!==null&&!$this->db->fetchOne('SELECT id FROM cms_media WHERE id=?',[$id]))return $this->json(['error'=>'unknown_media'],422);
  $this->db->transactional(function()use($id,$slot,$actor){
   if($id===null)$this->db->delete('cms_brand',['slot'=>$slot]);
   else $this->db->executeStatement('INSERT INTO cms_brand (slot,media_id,updated_by,updated_at) VALUES (?,?,?,UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE media_id=VALUES(media_id),updated_by=VALUES(updated_by),updated_at=VALUES(updated_at)',[$slot,$id,$actor->username]);
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>'brand_'.$slot,'content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);
  });
  return $this->json(['slot'=>$slot,'mediaId'=>$id]);
 }
}
