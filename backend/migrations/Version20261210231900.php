<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210231900 extends AbstractMigration
{
 public function getDescription():string{return 'Controlled publication request queue';}
 public function up(Schema $schema):void{
  $this->addSql('CREATE TABLE cms_publication (id INT AUTO_INCREMENT NOT NULL, actor VARCHAR(100) NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, release_sha CHAR(40) DEFAULT NULL, PRIMARY KEY(id), INDEX idx_publication_status(status,id)) DEFAULT CHARACTER SET utf8mb4');
  $this->addSql('CREATE TABLE cms_publication_lock (id INT NOT NULL PRIMARY KEY)');
  $this->addSql('INSERT INTO cms_publication_lock (id) VALUES (1)');
 }
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_publication');$this->addSql('DROP TABLE cms_publication_lock');}
}
