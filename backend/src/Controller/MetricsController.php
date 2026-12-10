<?php
declare(strict_types=1);
namespace App\Controller;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
final readonly class MetricsController
{
 public function __construct(private Connection $db){}
 #[Route('/internal/metrics',methods:['GET'])]
 public function metrics():Response{
  $headers=['Content-Type'=>'text/plain; version=0.0.4; charset=utf-8','Cache-Control'=>'no-store'];
  $lines=[];
  try{
   $start=hrtime(true);
   $this->db->executeQuery('SELECT 1');
   $lines[]='# TYPE bro_world_enterprise_database_probe_seconds gauge';
   $lines[]='bro_world_enterprise_database_probe_seconds '.sprintf('%.6F',(hrtime(true)-$start)/1e9);
   $queries=[
    'bro_world_enterprise_content_published'=>["Published solution translations","SELECT COUNT(*) FROM solution_content WHERE published=1"],
    'bro_world_enterprise_sessions_active'=>["Unexpired local CMS session records","SELECT COUNT(*) FROM cms_session WHERE expires_at>UTC_TIMESTAMP()"],
    'bro_world_enterprise_media_bytes'=>["Registered media bytes","SELECT COALESCE(SUM(bytes),0) FROM cms_media"],
    'bro_world_enterprise_notifications_pending'=>["Pending notification records","SELECT COUNT(*) FROM cms_notification WHERE status='pending'"],
    'bro_world_enterprise_notifications_failed'=>["Failed notification records","SELECT COUNT(*) FROM cms_notification WHERE status='failed'"],
    'bro_world_enterprise_backup_last_success_timestamp_seconds'=>["Last recorded successful backup Unix timestamp","SELECT COALESCE(MAX(UNIX_TIMESTAMP(created_at)),0) FROM cms_operation WHERE kind='backup' AND status='success'"],
   ];
   foreach($queries as $name=>[$help,$sql]){
    $lines[]='# HELP '.$name.' '.$help;
    $lines[]='# TYPE '.$name.' gauge';
    $lines[]=$name.' '.(int)$this->db->fetchOne($sql);
   }
   $lines[]='# TYPE bro_world_enterprise_database_up gauge';
   $lines[]='bro_world_enterprise_database_up 1';
   return new Response(implode("\n",$lines)."\n",200,$headers);
  }catch(\Throwable){return new Response("# TYPE bro_world_enterprise_database_up gauge\nbro_world_enterprise_database_up 0\n",503,$headers);}
 }
}
