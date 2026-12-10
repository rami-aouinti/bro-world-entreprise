<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210212500 extends AbstractMigration
{
 public function getDescription():string{return 'Private contact inbox and bounded submission counters';}
 public function up(Schema $schema):void{
  $this->addSql('CREATE TABLE cms_lead (id INT AUTO_INCREMENT NOT NULL, locale VARCHAR(2) NOT NULL, kind VARCHAR(16) NOT NULL, name VARCHAR(120) NOT NULL, email VARCHAR(254) NOT NULL, message TEXT NOT NULL, status VARCHAR(16) NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY(id), INDEX idx_lead_created (created_at)) DEFAULT CHARACTER SET utf8mb4');
  $this->addSql('CREATE TABLE cms_contact_limit (bucket CHAR(64) NOT NULL, window_start DATETIME NOT NULL, hits INT NOT NULL, PRIMARY KEY(bucket,window_start)) DEFAULT CHARACTER SET utf8mb4');
 }
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_contact_limit');$this->addSql('DROP TABLE cms_lead');}
}
