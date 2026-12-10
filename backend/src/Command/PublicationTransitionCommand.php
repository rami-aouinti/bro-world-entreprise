<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:publication:transition',description:'Record operator-controlled publication state')]
final class PublicationTransitionCommand extends Command
{
 public function __construct(private readonly Connection $db){parent::__construct();}
 protected function configure():void{$this->addArgument('id',InputArgument::REQUIRED)->addArgument('state',InputArgument::REQUIRED)->addArgument('sha',InputArgument::OPTIONAL);}
 protected function execute(InputInterface $input,OutputInterface $output):int{
  $id=$input->getArgument('id');$state=$input->getArgument('state');$sha=$input->getArgument('sha');
  if(!ctype_digit($id)||!in_array($state,['building','deployed','failed'],true))return Command::INVALID;
  if($state!=='failed'&&(!is_string($sha)||!preg_match('/^[a-f0-9]{40}$/D',$sha)))return Command::INVALID;
  if($state==='building')$n=$this->db->executeStatement("UPDATE cms_publication SET status='building',release_sha=?,updated_at=UTC_TIMESTAMP() WHERE id=? AND status='queued'",[$sha,$id]);
  elseif($state==='deployed')$n=$this->db->executeStatement("UPDATE cms_publication SET status='deployed',updated_at=UTC_TIMESTAMP() WHERE id=? AND status='building' AND release_sha=?",[$id,$sha]);
  else $n=$this->db->executeStatement("UPDATE cms_publication SET status='failed',updated_at=UTC_TIMESTAMP() WHERE id=? AND status='building'",[$id]);
  if($n!==1){$output->writeln('Transition rejected');return Command::FAILURE;}
  $output->writeln('Publication '.$id.' '.$state);return Command::SUCCESS;
 }
}
