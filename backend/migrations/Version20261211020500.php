<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261211020500 extends AbstractMigration{
 public function getDescription():string{return 'Localized blog draft and published revisions';}
 public function up(Schema $schema):void{$this->addSql("CREATE TABLE cms_blog (locale VARCHAR(2) NOT NULL, slug VARCHAR(80) NOT NULL, draft JSON NOT NULL, published JSON DEFAULT NULL, revision INT NOT NULL, updated_by VARCHAR(100) NOT NULL, updated_at DATETIME NOT NULL, PRIMARY KEY(locale,slug)) DEFAULT CHARACTER SET utf8mb4");}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_blog');}
}
