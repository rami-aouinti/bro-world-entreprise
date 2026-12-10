<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210215600 extends AbstractMigration
{
 public function getDescription():string{return 'Operational maintenance receipts';}
 public function up(Schema $schema):void{$this->addSql('CREATE TABLE cms_operation (id BIGINT AUTO_INCREMENT NOT NULL, kind VARCHAR(32) NOT NULL, status VARCHAR(16) NOT NULL, reference VARCHAR(100) NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY(id), INDEX idx_operation_kind(kind,id)) DEFAULT CHARACTER SET utf8mb4');}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_operation');}
}
