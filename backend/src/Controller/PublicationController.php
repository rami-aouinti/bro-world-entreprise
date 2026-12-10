<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/publications')]
final readonly class PublicationController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'private, no-store']);}
 #[Route('',methods:['GET'])]
 public function index(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  return $this->json(['items'=>$this->db->fetchAllAssociative('SELECT id,actor,status,created_at,updated_at,release_sha FROM cms_publication ORDER BY id DESC LIMIT 50')]);
 }
 #[Route('',methods:['POST'])]
 public function create(Request $r):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  return $this->db->transactional(function()use($actor){
   $this->db->fetchOne('SELECT id FROM cms_publication_lock WHERE id=1 FOR UPDATE');
   if($this->db->fetchOne("SELECT id FROM cms_publication WHERE status IN ('queued','building') LIMIT 1"))return $this->json(['error'=>'publication_in_progress'],409);
   $now=gmdate('Y-m-d H:i:s');
   $this->db->insert('cms_publication',['actor'=>$actor->username,'status'=>'queued','created_at'=>$now,'updated_at'=>$now]);
   $id=(int)$this->db->lastInsertId();
   $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>'publication_request','content_id'=>$id,'created_at'=>$now]);
   return $this->json(['id'=>$id,'status'=>'queued'],202);
  });
 }
 #[Route('/{id}/cancel',requirements:['id'=>'[0-9]+'],methods:['POST'])]
 public function cancel(Request $r,int $id):JsonResponse{
  $actor=$this->auth->authenticate($r);
  if(!$actor)return $this->json(['error'=>'unauthorized'],401);
  if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
  $n=$this->db->executeStatement("UPDATE cms_publication SET status='cancelled',updated_at=UTC_TIMESTAMP() WHERE id=? AND status='queued'",[$id]);
  return $n===1?$this->json(['status'=>'cancelled']):$this->json(['error'=>'not_queued'],409);
 }
}
