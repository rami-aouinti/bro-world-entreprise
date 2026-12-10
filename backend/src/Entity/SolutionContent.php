<?php
declare(strict_types=1);
namespace App\Entity;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'solution_content')]
#[ORM\UniqueConstraint(name: 'uniq_solution_locale', columns: ['slug', 'locale'])]
class SolutionContent
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column]
    private ?int $id = null;
    #[ORM\Column(length: 80)]
    public string $slug;
    #[ORM\Column(length: 2)]
    public string $locale;
    #[ORM\Column(length: 180)]
    public string $title;
    #[ORM\Column(type: 'text')]
    public string $description;
    #[ORM\Column]
    public bool $published = false;
    #[ORM\Column]
    public int $position = 0;

    public function __construct(string $slug, string $locale, string $title, string $description)
    {
        if (!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $slug) || strlen($slug)>80 || !in_array($locale, ['en','de','fr'], true)) {
            throw new \InvalidArgumentException('Invalid slug or locale.');
        }
        $this->slug = $slug;
        $this->locale = $locale;
        $this->title = $title;
        $this->description = $description;
    }

    public function getId(): ?int { return $this->id; }

    public function toAdminArray(): array
    {
        return $this->toPublicArray() + ['id'=>$this->id,'published'=>$this->published,'position'=>$this->position];
    }

    public function toPublicArray(): array
    {
        return ['slug'=>$this->slug,'locale'=>$this->locale,'title'=>$this->title,'description'=>$this->description];
    }
}
