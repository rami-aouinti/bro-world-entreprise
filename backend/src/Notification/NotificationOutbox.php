<?php
declare(strict_types=1);
namespace App\Notification;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
final readonly class NotificationOutbox
{
 public function __construct(private Connection $db,#[Autowire('%env(CMS_MAIL_MODE)%')] private string $mode){}
 public function enqueue(int $leadId):void{
  if($this->mode==='disabled')return;
  if(!in_array($this->mode,['sandbox','live'],true))throw new \RuntimeException('Invalid notification mode');
  foreach(['contact_confirmation','admin_alert'] as $kind)$this->db->insert('cms_notification',['lead_id'=>$leadId,'kind'=>$kind,'delivery_mode'=>$this->mode,'status'=>'pending','attempts'=>0,'available_at'=>gmdate('Y-m-d H:i:s'),'created_at'=>gmdate('Y-m-d H:i:s')]);
 }
}
