<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
final readonly class NotificationController
{
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,#[Autowire('%env(CMS_MAIL_MODE)%')] private string $mode){}
 #[Route('/api/admin/notifications',methods:['GET'])]
 public function list(Request $request):JsonResponse{
  $headers=['Cache-Control'=>'private, no-store'];$actor=$this->auth->authenticate($request);
  if(!$actor)return new JsonResponse(['error'=>'unauthorized'],401,$headers);
  if($actor->role!=='admin')return new JsonResponse(['error'=>'forbidden'],403,$headers);
  $items=$this->db->fetchAllAssociative('SELECT id,lead_id,kind,delivery_mode,status,attempts,created_at,available_at,completed_at FROM cms_notification ORDER BY id DESC LIMIT 100');
  return new JsonResponse(['mode'=>$this->mode,'items'=>$items],200,$headers);
 }
}
