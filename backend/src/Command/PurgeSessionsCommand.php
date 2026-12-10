<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:sessions:purge',description:'Remove expired Enterprise OIDC sessions')]
final class PurgeSessionsCommand extends Command
{
 public function __construct(private readonly Connection $db){parent::__construct();}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $count=$this->db->executeStatement('DELETE FROM cms_session WHERE expires_at<=UTC_TIMESTAMP()');
  $output->writeln('Purged '.$count.' expired sessions');return Command::SUCCESS;
 }
}
