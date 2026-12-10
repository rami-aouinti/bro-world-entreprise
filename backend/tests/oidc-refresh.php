<?php
declare(strict_types=1);
require __DIR__.'/../vendor/autoload.php';
use App\Security\{OidcAuthenticator,OidcRefresh,OidcSession};
use Doctrine\DBAL\DriverManager;
use Symfony\Component\HttpClient\{MockHttpClient,Response\MockResponse};
use Symfony\Component\HttpFoundation\Request;
function check(bool $ok,string $message):void{if(!$ok)throw new RuntimeException($message);}
$db=DriverManager::getConnection((new Doctrine\DBAL\Tools\DsnParser(['mysql'=>'pdo_mysql']))->parse(getenv('DATABASE_URL')));
$issuer='https://auth.example.test/realms/enterprise';
$actor='oidc:'.hash('sha256','subject');
$claims=['active'=>true,'iss'=>$issuer,'azp'=>'enterprise','typ'=>'Bearer','exp'=>time()+900,'aud'=>['enterprise'],'sub'=>'subject','resource_access'=>['enterprise'=>['roles'=>['cms-admin']]]];
$access='new.access.token';$calls=0;
$http=new MockHttpClient(function($method,$url,$options)use(&$calls,$issuer,$claims,$access){
 ++$calls;
 if($url===$issuer.'/protocol/openid-connect/token')return new MockResponse(json_encode(['access_token'=>$access,'refresh_token'=>'rotated-refresh','expires_in'=>900],JSON_THROW_ON_ERROR));
 if($url===$issuer.'/protocol/openid-connect/token/introspect')return new MockResponse(json_encode($claims,JSON_THROW_ON_ERROR));
 throw new RuntimeException('Unexpected endpoint');
});
$auth=new OidcAuthenticator($http,$issuer,'enterprise','test-secret');
$s=new OidcSession($db,'test-secret',new OidcRefresh($http,$auth,'test-secret'));
$c=$s->cookie('old.access.token',time()+30,$actor,'original-refresh');
$r=new Request([],[],[],[OidcSession::NAME=>$c->getValue()]);$hash=$s->hash($r);
try{
 check($s->read($r)===$access,'Refresh failed');
 check($calls===2,'Expected token exchange and introspection');
 check($s->read($r)===$access&&$calls===2,'Unexpected duplicate refresh');
 $row=$db->fetchAssociative('SELECT * FROM cms_session WHERE session_hash=?',[$hash]);
 check(!str_contains($row['encrypted_refresh'],'rotated-refresh'),'Refresh credential exposed');
 check(strtotime($row['absolute_expires_at'].' UTC')<=time()+28800,'Absolute cap exceeded');
 $s->revoke($r);check($s->read($r)===null,'Revoked session accepted');
}finally{$s->revoke($r);}
$bad=new MockHttpClient(new MockResponse('{}',['http_code'=>400]));
$badAuth=new OidcAuthenticator($bad,$issuer,'enterprise','test-secret');
$badSession=new OidcSession($db,'test-secret',new OidcRefresh($bad,$badAuth,'test-secret'));
$c=$badSession->cookie('old.access.token',time()+30,$actor,'invalid-refresh');
$r=new Request([],[],[],[OidcSession::NAME=>$c->getValue()]);
try{
 check($badSession->read($r)===null,'Invalid refresh accepted');
 check(!$db->fetchOne('SELECT 1 FROM cms_session WHERE session_hash=?',[$badSession->hash($r)]),'Failed session retained');
}finally{$badSession->revoke($r);}
echo "OIDC refresh integration tests passed (mock provider, real database)\n";
