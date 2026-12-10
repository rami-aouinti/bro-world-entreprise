<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210204800 extends AbstractMigration
{
    public function getDescription():string{return 'Individual CMS credentials and content audit trail';}
    public function up(Schema $schema):void
    {
        $this->addSql('CREATE TABLE cms_admin (username VARCHAR(100) NOT NULL, role VARCHAR(16) NOT NULL, token_hash CHAR(64) NOT NULL, enabled TINYINT(1) NOT NULL, expires_at DATETIME NOT NULL, UNIQUE INDEX uniq_admin_token (token_hash), PRIMARY KEY(username)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE cms_audit (id BIGINT AUTO_INCREMENT NOT NULL, actor VARCHAR(100) NOT NULL, action VARCHAR(32) NOT NULL, content_id INT NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4');
    }
    public function down(Schema $schema):void{$this->addSql('DROP TABLE cms_audit');$this->addSql('DROP TABLE cms_admin');}
}
