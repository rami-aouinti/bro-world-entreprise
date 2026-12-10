<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:content:seed',description:'Initialize missing localized solution content without overwriting existing records')]
final class SeedContentCommand extends Command
{
    public function __construct(private readonly Connection $connection){parent::__construct();}
    protected function configure():void{$this->addOption('publish',null,InputOption::VALUE_NONE,'Publish newly inserted records');}
    protected function execute(InputInterface $input,OutputInterface $output):int
    {
        $items=json_decode(file_get_contents(__DIR__.'/../../resources/solutions.json'),true,512,JSON_THROW_ON_ERROR);
        $count=$this->connection->transactional(function(Connection $db) use ($items,$input):int {
            $count=0;
            foreach($items as $item){
                $count+=$db->executeStatement('INSERT INTO solution_content (slug,locale,title,description,published,position) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE id=id',[$item['slug'],$item['locale'],$item['title'],$item['description'],$input->getOption('publish')?1:0,$item['position']]);
            }
            return $count;
        });
        $output->writeln(sprintf('Inserted %d missing entries; existing content unchanged.',$count));
        return Command::SUCCESS;
    }
}
