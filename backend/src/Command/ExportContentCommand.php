<?php
declare(strict_types=1);
namespace App\Command;
use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
#[AsCommand(name:'cms:content:export',description:'Export a consistent snapshot of published solution content')]
final class ExportContentCommand extends Command
{
    public function __construct(private readonly Connection $connection){parent::__construct();}
    protected function execute(InputInterface $input,OutputInterface $output):int
    {
        $items=$this->connection->fetchAllAssociative('SELECT slug, locale, title, description FROM solution_content WHERE published = 1 ORDER BY locale, position, slug');
        $output->writeln(json_encode(['schemaVersion'=>1,'items'=>$items],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES),OutputInterface::OUTPUT_RAW);
        return Command::SUCCESS;
    }
}
