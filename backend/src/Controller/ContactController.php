<?php
declare(strict_types=1);
namespace App\Controller;
use Doctrine\DBAL\Connection;
use App\Notification\NotificationOutbox;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
final readonly class ContactController
{
 public function __construct(private Connection $db,private NotificationOutbox $outbox,#[Autowire('%kernel.secret%')] private string $secret,#[Autowire('%env(bool:CMS_CONTACT_ENABLED)%')] private bool $enabled){}
 private function json(array $data,int $status):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
 #[Route('/api/v1/contact',methods:['POST'])]
 public function submit(Request $r):JsonResponse{
  if(!$this->enabled)return $this->json(['error'=>'contact_disabled'],503);
  if($r->getContentTypeFormat()!=='json'||strlen($r->getContent())>16384)return $this->json(['error'=>'invalid_request'],400);
  try{$d=json_decode($r->getContent(),true,16,JSON_THROW_ON_ERROR);}catch(\JsonException){return $this->json(['error'=>'invalid_json'],400);}
  if(!is_array($d))return $this->json(['error'=>'invalid_fields'],422);
  if(($d['website']??'')!=='')return $this->json(['accepted'=>true],202);
  foreach(['name'=>120,'email'=>254,'message'=>4000] as $key=>$max){if(!is_string($d[$key]??null)||trim($d[$key])===''||mb_strlen($d[$key])>$max||preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u',$d[$key]))return $this->json(['error'=>'invalid_fields'],422);}
  if(!filter_var(trim($d['email']),FILTER_VALIDATE_EMAIL)||!in_array($d['locale']??null,['en','de','fr'],true)||!in_array($d['kind']??null,['contact','demo'],true)||($d['privacyAcknowledged']??false)!==true)return $this->json(['error'=>'invalid_fields'],422);
  $window=gmdate('Y-m-d H:00:00');$bucket=hash_hmac('sha256',$r->getClientIp()??'unknown',$this->secret);
  return $this->db->transactional(function()use($d,$window,$bucket){
   $this->db->executeStatement('INSERT INTO cms_contact_limit (bucket,window_start,hits) VALUES (?,?,1) ON DUPLICATE KEY UPDATE hits=hits+1',[$bucket,$window]);
   $hits=(int)$this->db->fetchOne('SELECT hits FROM cms_contact_limit WHERE bucket=? AND window_start=?',[$bucket,$window]);
   if($hits>5)return $this->json(['error'=>'rate_limited'],429);
   $this->db->insert('cms_lead',['locale'=>$d['locale'],'kind'=>$d['kind'],'name'=>trim($d['name']),'email'=>trim($d['email']),'message'=>trim($d['message']),'status'=>'new','created_at'=>gmdate('Y-m-d H:i:s')]);
   $this->outbox->enqueue((int)$this->db->lastInsertId());
   return $this->json(['accepted'=>true],202);
  });
 }
}
