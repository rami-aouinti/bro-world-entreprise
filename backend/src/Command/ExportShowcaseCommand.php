<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:showcase:export')]
final class ExportShowcaseCommand extends Command{
 public function __construct(private readonly Connection $db,#[Autowire('%kernel.project_dir%/var/media')] private readonly string $directory){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
 $items=[];foreach($this->db->fetchAllAssociative('SELECT product,settings FROM cms_showcase ORDER BY product') as $r)foreach(json_decode($r['settings'],true,32,JSON_THROW_ON_ERROR) as $a){
 $id=$a['mediaId'];if(!preg_match('/^[a-f0-9]{32}$/D',$id))throw new \RuntimeException('Invalid media id');
 $m=$this->db->fetchAssociative('SELECT mime,bytes,width,height,folder FROM cms_media WHERE id=?',[$id]);$path=$this->directory.'/'.$id;
 if(!$m||$m['folder']!=='showcase/'.$r['product']||!is_file($path)||filesize($path)!==(int)$m['bytes']||filesize($path)>2097152)throw new \RuntimeException('Invalid showcase media');
 $data=file_get_contents($path);$items[]=['product'=>$r['product'],'mediaId'=>$id,'title'=>$a['title'],'alt'=>$a['alt'],'description'=>$a['description'],'mime'=>$m['mime'],'width'=>(int)$m['width'],'height'=>(int)$m['height'],'sha256'=>hash('sha256',$data),'data'=>base64_encode($data)];
 }
 $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);return Command::SUCCESS;
 }
}
