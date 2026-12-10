<?php
declare(strict_types=1);
namespace App\Command;
use App\Page\PageSettings;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:pages:export',description:'Export published corporate page overrides')]
final class ExportPagesCommand extends Command
{
 public function __construct(private readonly Connection $db,private readonly PageSettings $settings){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $items=[];
  foreach($this->db->fetchAllAssociative('SELECT locale,slug,published FROM cms_page WHERE published IS NOT NULL ORDER BY locale,slug') as $row){$key=$row['locale'].'/'.$row['slug'];if(!isset($this->settings->defaults()[$key]))throw new \RuntimeException('Unknown page');$items[]=['locale'=>$row['locale'],'slug'=>$row['slug'],'settings'=>$this->settings->validate(json_decode($row['published'],true,32,JSON_THROW_ON_ERROR))];}
  $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);return Command::SUCCESS;
 }
}
