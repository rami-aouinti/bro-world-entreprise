<?php
declare(strict_types=1);
namespace App\Security;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\Request;
final readonly class AdminTokenAuthenticator
{
    public function __construct(private Connection $connection,private OidcAuthenticator $oidc,private OidcSession $session) {}
    public function authenticate(Request $request): ?AdminIdentity
    {
        $header=(string)$request->headers->get('Authorization');
        if($header==='Bearer session'){
            if(!in_array($request->getMethod(),['GET','HEAD'],true)&&$request->headers->get('Origin')!=='https://bro-world.de')return null;
            $token=$this->session->read($request);return $token?$this->oidc->authenticate($token):null;
        }
        if (!preg_match('/^Bearer ([a-f0-9]{64})$/D',$header,$match)) return str_starts_with($header,'Bearer ')?$this->oidc->authenticate(substr($header,7)):null;
        $row=$this->connection->fetchAssociative('SELECT username, role FROM cms_admin WHERE token_hash = ? AND enabled = 1 AND expires_at > UTC_TIMESTAMP()', [hash('sha256',$match[1])]);
        if (!$row || !in_array($row['role'],['admin','editor','viewer'],true)) return null;
        return new AdminIdentity($row['username'],$row['role']);
    }
}
