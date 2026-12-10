<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210212000 extends AbstractMigration
{
 public function getDescription():string{return 'Localized navigation draft and publication settings';}
 public function up(Schema $schema):void{$this->addSql('CREATE TABLE cms_navigation (locale VARCHAR(2) NOT NULL, slug VARCHAR(32) NOT NULL, draft JSON NOT NULL, published JSON DEFAULT NULL, revision INT NOT NULL, updated_by VARCHAR(100) NOT NULL, updated_at DATETIME NOT NULL, PRIMARY KEY(locale,slug)) DEFAULT CHARACTER SET utf8mb4');}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_navigation');}
}
