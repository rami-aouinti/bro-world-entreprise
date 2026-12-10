<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:leads:purge',description:'Purge expired contact records and rate-limit counters')]
final class PurgeLeadsCommand extends Command
{
 public function __construct(private readonly Connection $db){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $n=$this->db->executeStatement('DELETE FROM cms_lead WHERE created_at < UTC_TIMESTAMP() - INTERVAL 90 DAY');
  $this->db->executeStatement('DELETE FROM cms_contact_limit WHERE window_start < UTC_TIMESTAMP() - INTERVAL 2 DAY');
  $output->writeln('Purged '.$n.' contact records');return Command::SUCCESS;
 }
}
