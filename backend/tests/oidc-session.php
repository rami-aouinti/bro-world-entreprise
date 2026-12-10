<?php
require __DIR__.'/../vendor/autoload.php';
use App\Security\OidcSession;
use Doctrine\DBAL\DriverManager;
use Symfony\Component\HttpFoundation\Request;
$url=getenv('DATABASE_URL');if(!$url)throw new RuntimeException('Test database required');
$db=DriverManager::getConnection((new Doctrine\DBAL\Tools\DsnParser(['mysql'=>'pdo_mysql']))->parse($url));
$s=new OidcSession($db,'test-secret');
$token=str_repeat('test-token-',800);
$c=$s->cookie($token,time()+60,'oidc:test');
if(!$c->isHttpOnly()||!$c->isSecure()||$c->getSameSite()!=='strict'||strlen($c->getValue())!==64)throw new RuntimeException('Unsafe cookie');
$r=new Request([],[],[],[OidcSession::NAME=>$c->getValue()]);
$hash=hash('sha256',$c->getValue());
try{
 if($s->read($r)!==$token)throw new RuntimeException('Roundtrip failed');
 $row=$db->fetchAssociative('SELECT * FROM cms_session WHERE session_hash=?',[$hash]);
 if(!$row||str_contains($row['encrypted_token'],'test-token'))throw new RuntimeException('Unencrypted token');
 $v=$c->getValue();$v[20]=$v[20]==='a'?'b':'a';
 if($s->read(new Request([],[],[],[OidcSession::NAME=>$v]))!==null)throw new RuntimeException('Unknown cookie accepted');
 $db->update('cms_session',['encrypted_token'=>base64_encode(random_bytes(64))],['session_hash'=>$hash]);
 if($s->read($r)!==null)throw new RuntimeException('Tampered ciphertext accepted');
 $db->update('cms_session',['encrypted_token'=>$row['encrypted_token'],'expires_at'=>gmdate('Y-m-d H:i:s',time()-60)],['session_hash'=>$hash]);
 if($s->read($r)!==null)throw new RuntimeException('Expired session accepted');
 $db->update('cms_session',['expires_at'=>gmdate('Y-m-d H:i:s',time()+60)],['session_hash'=>$hash]);
 $s->revoke($r);if($s->read($r)!==null)throw new RuntimeException('Revoked session accepted');
}finally{$db->delete('cms_session',['session_hash'=>$hash]);}
echo "Server-side session tests passed\n";
