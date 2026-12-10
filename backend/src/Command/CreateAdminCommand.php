<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:admin:issue-token',description:'Issue or rotate an individual CMS administrator credential')]
final class CreateAdminCommand extends Command
{
    public function __construct(private readonly Connection $connection){parent::__construct();}
    protected function configure():void
    {
        $this->addArgument('username',InputArgument::REQUIRED)->addArgument('role',InputArgument::REQUIRED);
    }
    protected function execute(InputInterface $input,OutputInterface $output):int
    {
        $name=(string)$input->getArgument('username');$role=(string)$input->getArgument('role');
        if (!preg_match('/^[a-zA-Z0-9_.@-]{3,100}$/D',$name)||!in_array($role,['admin','editor','viewer'],true)) return Command::INVALID;
        $token=bin2hex(random_bytes(32));
        $this->connection->transactional(function()use($name,$role,$token){
        $this->connection->executeStatement('INSERT INTO cms_admin (username,role,token_hash,enabled,expires_at) VALUES (?,?,?,1,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 1 DAY)) ON DUPLICATE KEY UPDATE role=VALUES(role),token_hash=VALUES(token_hash),enabled=1,expires_at=VALUES(expires_at)',[$name,$role,hash('sha256',$token)]);
        $this->connection->insert('cms_audit',['actor'=>'operator','action'=>'credential_issue','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);
        });
        $output->writeln($token);
        return Command::SUCCESS;
    }
}
