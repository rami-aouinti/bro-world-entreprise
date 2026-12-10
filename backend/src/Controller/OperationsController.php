<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use App\Security\OidcAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
final readonly class OperationsController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,private OidcAuthenticator $oidc,#[Autowire('%kernel.project_dir%/var/media')]private string $mediaDir,#[Autowire('%env(bool:CMS_CONTACT_ENABLED)%')]private bool $contact,#[Autowire('%env(CMS_MAIL_MODE)%')]private string $mailMode){}
 #[Route('/api/admin/operations',methods:['GET'])]
 public function overview(Request $r):JsonResponse{
  $headers=['Cache-Control'=>'private, no-store'];
  $actor=$this->auth->authenticate($r);
  if(!$actor)return new JsonResponse(['error'=>'unauthorized'],401,$headers);
  if($actor->role!=='admin')return new JsonResponse(['error'=>'forbidden'],403,$headers);
  $start=hrtime(true);$this->db->executeQuery('SELECT 1');$latency=round((hrtime(true)-$start)/1000000,2);
  $content=$this->db->fetchAssociative('SELECT COUNT(*) AS total,COALESCE(SUM(published=1),0) AS published FROM solution_content');
  $media=$this->db->fetchAssociative('SELECT COUNT(*) AS total,COALESCE(SUM(bytes),0) AS bytes FROM cms_media');
  $queue=['pending'=>0,'processing'=>0,'sent'=>0,'simulated'=>0,'failed'=>0];
  foreach($this->db->fetchAllAssociative('SELECT status,COUNT(*) AS total FROM cms_notification GROUP BY status') as $row)if(array_key_exists($row['status'],$queue))$queue[$row['status']]=(int)$row['total'];
  $oldest=$this->db->fetchOne("SELECT MIN(available_at) FROM cms_notification WHERE status='pending' AND available_at<=UTC_TIMESTAMP()");
  $disk=@disk_free_space(is_dir($this->mediaDir)?$this->mediaDir:dirname($this->mediaDir));
  return new JsonResponse(['observedAt'=>gmdate(DATE_ATOM),'database'=>['status'=>'up','probeMs'=>$latency],'content'=>['total'=>(int)$content['total'],'published'=>(int)$content['published'],'pageOverrides'=>(int)$this->db->fetchOne('SELECT COUNT(*) FROM cms_page WHERE published IS NOT NULL')],'media'=>['registeredFiles'=>(int)$media['total'],'registeredBytes'=>(int)$media['bytes'],'filesystemFreeBytes'=>$disk===false?null:(int)$disk],'notifications'=>['counts'=>$queue,'oldestDueAt'=>$oldest?:null],'configuration'=>['contactEnabled'=>$this->contact,'mailMode'=>$this->mailMode,'oidcConfigured'=>$this->oidc->enabled()],'operations'=>$this->db->fetchAllAssociative('SELECT kind,status,reference,created_at FROM cms_operation ORDER BY id DESC LIMIT 50')],200,$headers);
 }
}
