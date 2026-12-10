<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210210800 extends AbstractMigration
{
    public function getDescription():string{return 'Versioned appearance drafts and publication';}
    public function up(Schema $schema):void
    {
        $this->addSql('CREATE TABLE cms_appearance (id INT NOT NULL, draft JSON NOT NULL, published JSON NOT NULL, revision INT NOT NULL, updated_by VARCHAR(100) NOT NULL, updated_at DATETIME NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4');
    }
    public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_appearance');}
}
