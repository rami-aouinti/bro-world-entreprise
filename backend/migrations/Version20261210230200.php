<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210230200 extends AbstractMigration
{
 public function getDescription():string{return 'Opaque server-side OIDC sessions';}
 public function up(Schema $schema):void{$this->addSql('CREATE TABLE cms_session (session_hash CHAR(64) NOT NULL, actor VARCHAR(100) NOT NULL, encrypted_token MEDIUMTEXT NOT NULL, created_at DATETIME NOT NULL, expires_at DATETIME NOT NULL, PRIMARY KEY(session_hash), INDEX idx_session_expiry(expires_at), INDEX idx_session_actor(actor)) DEFAULT CHARACTER SET utf8mb4');}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_session');}
}
