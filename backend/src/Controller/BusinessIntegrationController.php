<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
#[Route('/api/admin/business-integrations')]
final readonly class BusinessIntegrationController
{
 public function __construct(private AdminTokenAuthenticator $auth,#[Autowire('%env(bool:CMS_CONTACT_ENABLED)%')] private bool $contactEnabled){}
 #[Route('',methods:['GET'])]
 public function status(Request $request):JsonResponse{
  $actor=$this->auth->authenticate($request);
  $headers=['Cache-Control'=>'private, no-store'];
  if(!$actor)return new JsonResponse(['error'=>'unauthorized'],401,$headers);
  if($actor->role!=='admin')return new JsonResponse(['error'=>'forbidden'],403,$headers);
  return new JsonResponse(['schemaVersion'=>1,'contactEnabled'=>$this->contactEnabled,'mode'=>'disabled','dispatchEnabled'=>false,'integrations'=>[
   ['id'=>'crm','contract'=>'enterprise.inquiry.crm.v1','status'=>'contract_only'],
   ['id'=>'helpdesk','contract'=>'enterprise.inquiry.helpdesk.v1','status'=>'contract_only']
  ]],200,$headers);
 }
}
