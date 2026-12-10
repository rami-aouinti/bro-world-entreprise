<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210213500 extends AbstractMigration
{
 public function getDescription():string{return 'Transactional email notification outbox';}
 public function up(Schema $schema):void{$this->addSql("CREATE TABLE cms_notification (id INT AUTO_INCREMENT NOT NULL, lead_id INT NOT NULL, kind VARCHAR(32) NOT NULL, delivery_mode VARCHAR(16) NOT NULL, status VARCHAR(16) NOT NULL, attempts INT NOT NULL DEFAULT 0, available_at DATETIME NOT NULL, created_at DATETIME NOT NULL, completed_at DATETIME DEFAULT NULL, PRIMARY KEY(id), UNIQUE INDEX uniq_lead_kind(lead_id,kind), INDEX idx_notification_due(status,available_at), CONSTRAINT fk_notification_lead FOREIGN KEY(lead_id) REFERENCES cms_lead(id) ON DELETE CASCADE) DEFAULT CHARACTER SET utf8mb4");}
 public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_notification');}
}
