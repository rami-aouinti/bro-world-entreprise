<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210230400 extends AbstractMigration
{
 public function getDescription():string{return 'Refresh credentials and absolute session expiry';}
 public function up(Schema $schema):void{$this->addSql('ALTER TABLE cms_session ADD encrypted_refresh MEDIUMTEXT DEFAULT NULL, ADD access_expires_at DATETIME DEFAULT NULL, ADD absolute_expires_at DATETIME DEFAULT NULL');}
 public function down(Schema $schema):void{$this->addSql('ALTER TABLE cms_session DROP encrypted_refresh, DROP access_expires_at, DROP absolute_expires_at');}
}
