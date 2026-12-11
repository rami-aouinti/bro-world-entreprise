<?php
declare(strict_types=1);
namespace App\Command;
use App\Blog\BlogSettings;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:blog:export',description:'Export published blog article overrides')]
final class ExportBlogCommand extends Command
{
 public function __construct(private readonly Connection $db,private readonly BlogSettings $settings){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $items=[];
  foreach($this->db->fetchAllAssociative('SELECT locale,slug,published FROM cms_blog WHERE published IS NOT NULL ORDER BY locale,slug') as $row){$key=$row['locale'].'/'.$row['slug'];$items[]=['locale'=>$row['locale'],'slug'=>$row['slug'],'settings'=>$this->settings->validate(json_decode($row['published'],true,32,JSON_THROW_ON_ERROR))];}
  $groups=[];foreach($items as $item){if(!isset($this->settings->defaults()[$item['locale'].'/'.$item['slug']]))$groups[$item['slug']][$item['locale']]=$item;}
  $items=array_values(array_filter($items,fn($item)=>isset($this->settings->defaults()[$item['locale'].'/'.$item['slug']])||count($groups[$item['slug']]??[])===3));
  $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);return Command::SUCCESS;
 }
}
