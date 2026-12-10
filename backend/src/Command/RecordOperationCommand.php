<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:operations:record',description:'Record an operator-reported maintenance outcome')]
final class RecordOperationCommand extends Command
{
 public function __construct(private readonly Connection $db){parent::__construct();}
 protected function configure():void{$this->addArgument('kind',InputArgument::REQUIRED)->addArgument('status',InputArgument::REQUIRED)->addArgument('reference',InputArgument::REQUIRED);}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $kind=$input->getArgument('kind');$status=$input->getArgument('status');$reference=$input->getArgument('reference');
  if(!in_array($kind,['backup','notifications','purge','sessions','static_release','static_rollback'],true)||!in_array($status,['success','failure'],true)||!preg_match('/^[A-Za-z0-9._-]{1,100}$/D',$reference))return Command::INVALID;
  $this->db->insert('cms_operation',['kind'=>$kind,'status'=>$status,'reference'=>$reference,'created_at'=>gmdate('Y-m-d H:i:s')]);
  $this->db->executeStatement('DELETE FROM cms_operation WHERE created_at < UTC_TIMESTAMP() - INTERVAL 180 DAY');
  $output->writeln('Operation recorded');return Command::SUCCESS;
 }
}
