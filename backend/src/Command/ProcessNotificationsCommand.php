<?php
declare(strict_types=1);
namespace App\Command;
use App\Notification\ContactEmailFactory;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport;
#[AsCommand(name:'cms:notifications:process',description:'Process a bounded batch of queued notifications')]
final class ProcessNotificationsCommand extends Command
{
 public function __construct(private readonly Connection $db,private readonly ContactEmailFactory $factory,#[Autowire('%env(CMS_MAIL_MODE)%')]private readonly string $mode,#[Autowire('%env(CMS_MAILER_DSN)%')]private readonly string $dsn,#[Autowire('%env(CMS_MAIL_FROM)%')]private readonly string $from,#[Autowire('%env(CMS_MAIL_ADMIN)%')]private readonly string $admin){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  if($this->mode==='disabled')return Command::SUCCESS;
  if(!in_array($this->mode,['sandbox','live'],true))return Command::INVALID;
  $mailer=null;
  if($this->mode==='live'){
   if(!preg_match('~^smtps?://~',$this->dsn)||!filter_var($this->from,FILTER_VALIDATE_EMAIL)||!filter_var($this->admin,FILTER_VALIDATE_EMAIL)){$output->writeln('Live SMTP configuration incomplete');return Command::FAILURE;}
   try{$mailer=new Mailer(Transport::fromDsn($this->dsn));}catch(\Throwable){$output->writeln('SMTP configuration invalid');return Command::FAILURE;}
  }
  $count=0;
  for($i=0;$i<20;$i++){
   $job=$this->db->transactional(function(){
    $row=$this->db->fetchAssociative("SELECT n.*,l.locale,l.email FROM cms_notification n JOIN cms_lead l ON l.id=n.lead_id WHERE n.status='pending' AND n.available_at<=UTC_TIMESTAMP() AND (n.delivery_mode='sandbox' OR n.delivery_mode=?) ORDER BY n.id LIMIT 1 FOR UPDATE SKIP LOCKED",[$this->mode]);
    if(!$row)return null;
    $this->db->update('cms_notification',['status'=>'processing','attempts'=>(int)$row['attempts']+1],['id'=>$row['id']]);return $row;
   });
   if(!$job)break;
   $attempt=(int)$job['attempts']+1;
   try{
    if($job['delivery_mode']==='sandbox')$status='simulated';
    else{
     if($this->mode!=='live'||!$mailer)throw new \RuntimeException('Live delivery disabled');
     $mailer->send($this->factory->create($job,$this->from,$this->admin));$status='sent';
    }
    $this->db->update('cms_notification',['status'=>$status,'completed_at'=>gmdate('Y-m-d H:i:s')],['id'=>$job['id'],'status'=>'processing']);
   }catch(\Throwable){
    $this->db->update('cms_notification',['status'=>$attempt>=5?'failed':'pending','available_at'=>gmdate('Y-m-d H:i:s',time()+min(3600,60*2**$attempt))],['id'=>$job['id'],'status'=>'processing']);
   }
   $count++;
  }
  $output->writeln('Processed '.$count.' notifications');return Command::SUCCESS;
 }
}
