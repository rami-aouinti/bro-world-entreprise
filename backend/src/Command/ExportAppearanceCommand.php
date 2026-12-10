<?php
declare(strict_types=1);
namespace App\Command;
use App\Appearance\AppearanceSettings;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:appearance:export',description:'Export published appearance settings')]
final class ExportAppearanceCommand extends Command
{
    public function __construct(private readonly Connection $db,private readonly AppearanceSettings $settings){parent::__construct();}
    protected function execute(InputInterface $input,OutputInterface $output):int
    {
        $row=$this->db->fetchOne('SELECT published FROM cms_appearance WHERE id=1');
        $data=$row===false?$this->settings->defaults():$this->settings->validate(json_decode($row,true,32,JSON_THROW_ON_ERROR));
        $output->writeln(json_encode(['schemaVersion'=>1,'settings'=>$data],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),OutputInterface::OUTPUT_RAW);
        return Command::SUCCESS;
    }
}
