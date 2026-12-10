<?php
declare(strict_types=1);
namespace DoctrineMigrations;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
final class Version20261210204500 extends AbstractMigration
{
    public function getDescription(): string { return 'Create localized solution content'; }
    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE solution_content (id INT AUTO_INCREMENT NOT NULL, slug VARCHAR(80) NOT NULL, locale VARCHAR(2) NOT NULL, title VARCHAR(180) NOT NULL, description LONGTEXT NOT NULL, published TINYINT(1) NOT NULL, position INT NOT NULL, UNIQUE INDEX uniq_solution_locale (slug, locale), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4');
    }
    public function down(Schema $schema): void { $this->addSql('DROP TABLE solution_content'); }
}
