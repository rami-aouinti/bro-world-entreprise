<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261211021300 extends AbstractMigration{
 public function up(Schema $schema):void{$this->addSql('CREATE TABLE cms_showcase (product VARCHAR(32) NOT NULL, settings JSON NOT NULL, revision INT NOT NULL, PRIMARY KEY(product)) DEFAULT CHARACTER SET utf8mb4');}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_showcase');}
}
