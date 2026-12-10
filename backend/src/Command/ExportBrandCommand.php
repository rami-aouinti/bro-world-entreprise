<?php
declare(strict_types=1);
namespace App\Command;
use App\Controller\BrandController;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:brand:export',description:'Export only explicitly published brand assets')]
final class ExportBrandCommand extends Command
{
 public function __construct(private readonly Connection $db,#[Autowire('%kernel.project_dir%/var/media')] private readonly string $directory){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int
 {
  $items=[];
  foreach($this->db->fetchAllAssociative('SELECT b.slot,m.id,m.mime,m.alt_text,m.bytes FROM cms_brand b JOIN cms_media m ON m.id=b.media_id ORDER BY b.slot') as $row){
   if(!in_array($row['slot'],BrandController::SLOTS,true)||!preg_match('/^[a-f0-9]{32}$/D',$row['id']))throw new \RuntimeException('Invalid asset metadata');
   $path=$this->directory.'/'.$row['id'];
   if(!is_file($path)||filesize($path)>10*1024*1024||filesize($path)!==(int)$row['bytes'])throw new \RuntimeException('Missing or inconsistent asset');
   $data=file_get_contents($path);
   $items[]=['slot'=>$row['slot'],'mime'=>$row['mime'],'alt'=>$row['alt_text'],'sha256'=>hash('sha256',$data),'data'=>base64_encode($data)];
  }
  $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);
  return Command::SUCCESS;
 }
}
