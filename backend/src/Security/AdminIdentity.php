<?php
declare(strict_types=1);
namespace App\Security;
final readonly class AdminIdentity
{
    public function __construct(public string $username, public string $role) {}
    public function canEdit(): bool { return in_array($this->role,['admin','editor'],true); }
}
