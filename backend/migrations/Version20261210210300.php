<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210210300 extends AbstractMigration
{
    public function getDescription():string{return 'Persistent media library metadata';}
    public function up(Schema $schema):void
    {
        $this->addSql('CREATE TABLE cms_media (id CHAR(32) NOT NULL, name VARCHAR(180) NOT NULL, folder VARCHAR(240) NOT NULL, alt_text VARCHAR(250) NOT NULL, mime VARCHAR(32) NOT NULL, bytes INT NOT NULL, width INT NOT NULL, height INT NOT NULL, actor VARCHAR(100) NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY(id), INDEX idx_media_folder (folder)) DEFAULT CHARACTER SET utf8mb4');
    }
    public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_media');}
}
