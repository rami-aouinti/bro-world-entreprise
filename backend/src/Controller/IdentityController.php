<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/identity')]
final readonly class IdentityController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'private, no-store']);}
 #[Route('/me',methods:['GET'])]
 public function me(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  return $this->json(['username'=>$actor->username,'role'=>$actor->role,'provider'=>str_starts_with($actor->username,'oidc:')?'oidc':'local']);
 }
 #[Route('/accounts',methods:['GET'])]
 public function accounts(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  return $this->json(['items'=>$this->db->fetchAllAssociative('SELECT username,role,enabled,expires_at FROM cms_admin ORDER BY username LIMIT 500')]);
 }
 #[Route('/revoke',methods:['POST'])]
 public function revoke(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($r->getContentTypeFormat()!=='json'||strlen($r->getContent())>1024)return $this->json(['error'=>'invalid_request'],400);
  try{$d=json_decode($r->getContent(),true,8,JSON_THROW_ON_ERROR);}catch(\JsonException){return $this->json(['error'=>'invalid_json'],400);}
  $name=$d['username']??null;
  if(!is_string($name)||!preg_match('/^[a-zA-Z0-9_.@-]{3,100}$/D',$name))return $this->json(['error'=>'invalid_username'],422);
  if($actor->role!=='admin'&&$name!==$actor->username)return $this->json(['error'=>'forbidden'],403);
  return $this->db->transactional(function()use($actor,$name){
   $account=$this->db->fetchAssociative('SELECT username FROM cms_admin WHERE username=? FOR UPDATE',[$name]);
   if(!$account)return $this->json(['error'=>'not_found'],404);
   $this->db->update('cms_admin',['enabled'=>0],['username'=>$account['username']]);
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>'credential_revoke','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);
   return $this->json(['revoked'=>true,'username'=>$account['username']]);
  });
 }
 #[Route('/audit',methods:['GET'])]
 public function audit(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  $before=$r->query->getInt('before',0);
  $rows=$before>0?$this->db->fetchAllAssociative('SELECT id,actor,action,content_id,created_at FROM cms_audit WHERE id<? ORDER BY id DESC LIMIT 50',[$before]):$this->db->fetchAllAssociative('SELECT id,actor,action,content_id,created_at FROM cms_audit ORDER BY id DESC LIMIT 50');
  return $this->json(['items'=>$rows,'nextBefore'=>count($rows)===50?(int)$rows[49]['id']:null]);
 }
}
