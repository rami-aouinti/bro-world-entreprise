<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/leads')]
final readonly class LeadController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth){}
 private function json(array $d,int $status=200):JsonResponse{return new JsonResponse($d,$status,['Cache-Control'=>'private, no-store']);}
 #[Route('',methods:['GET'])]
 public function list(Request $r):JsonResponse{
  $a=$this->auth->authenticate($r);if(!$a)return $this->json(['error'=>'unauthorized'],401);if($a->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  $before=$r->query->getInt('before',0);$rows=$before>0?$this->db->fetchAllAssociative('SELECT * FROM cms_lead WHERE id<? ORDER BY id DESC LIMIT 50',[$before]):$this->db->fetchAllAssociative('SELECT * FROM cms_lead ORDER BY id DESC LIMIT 50');
  return $this->json(['items'=>$rows,'nextBefore'=>count($rows)===50?(int)$rows[49]['id']:null]);
 }
 #[Route('/{id}',requirements:['id'=>'[0-9]+'],methods:['PATCH','DELETE'])]
 public function change(Request $r,int $id):JsonResponse{
  $a=$this->auth->authenticate($r);if(!$a)return $this->json(['error'=>'unauthorized'],401);if($a->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  $status=null;
  if($r->isMethod('PATCH')){
   if($r->getContentTypeFormat()!=='json'||strlen($r->getContent())>1024)return $this->json(['error'=>'invalid_request'],400);
   try{$d=json_decode($r->getContent(),true,8,JSON_THROW_ON_ERROR);}catch(\JsonException){return $this->json(['error'=>'invalid_json'],400);}
   $status=$d['status']??null;if(!in_array($status,['new','in_progress','closed'],true))return $this->json(['error'=>'invalid_status'],422);
  }
  return $this->db->transactional(function()use($r,$id,$status,$a){
   if(!$this->db->fetchOne('SELECT id FROM cms_lead WHERE id=? FOR UPDATE',[$id]))return $this->json(['error'=>'not_found'],404);
   if($r->isMethod('DELETE'))$this->db->delete('cms_lead',['id'=>$id]);else $this->db->update('cms_lead',['status'=>$status],['id'=>$id]);
   $this->db->insert('cms_audit',['actor'=>$a->username,'action'=>$r->isMethod('DELETE')?'lead_delete':'lead_status','content_id'=>$id,'created_at'=>gmdate('Y-m-d H:i:s')]);
   return $this->json(['ok'=>true]);
  });
 }
}
