<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210211300 extends AbstractMigration
{
 public function getDescription():string{return 'Explicit public brand asset assignments';}
 public function up(Schema $schema):void{$this->addSql('CREATE TABLE cms_brand (slot VARCHAR(32) NOT NULL, media_id CHAR(32) NOT NULL, updated_by VARCHAR(100) NOT NULL, updated_at DATETIME NOT NULL, PRIMARY KEY(slot), CONSTRAINT fk_brand_media FOREIGN KEY(media_id) REFERENCES cms_media(id)) DEFAULT CHARACTER SET utf8mb4');}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_brand');}
}
