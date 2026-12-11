<?php
declare(strict_types=1);
namespace App\Command;
use App\Documentation\DocumentationSettings;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:documentation:export',description:'Export published guide metadata')]
final class ExportDocumentationCommand extends Command{
 public function __construct(private readonly Connection $db,private readonly DocumentationSettings $settings){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $items=[];$defaults=$this->settings->defaults();foreach($this->db->fetchAllAssociative('SELECT id,published FROM cms_documentation WHERE published IS NOT NULL ORDER BY id') as $row){if(!isset($defaults[$row['id']]))throw new \RuntimeException('Unknown guide');$items[]=['id'=>$row['id'],'settings'=>$this->settings->validate(json_decode($row['published'],true,32,JSON_THROW_ON_ERROR))];}
  $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);return Command::SUCCESS;
 }
}
