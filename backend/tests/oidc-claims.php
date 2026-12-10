<?php
require __DIR__.'/../vendor/autoload.php';
use App\Security\OidcAuthenticator;
use Symfony\Component\HttpClient\MockHttpClient;
$a=new OidcAuthenticator(new MockHttpClient(),'https://auth.example.test/realms/test','enterprise','test-secret');
$now=time();$claims=['active'=>true,'iss'=>'https://auth.example.test/realms/test','azp'=>'enterprise','typ'=>'Bearer','exp'=>$now+300,'aud'=>['enterprise'],'sub'=>'subject','resource_access'=>['enterprise'=>['roles'=>['cms-editor']]]];
if($a->mapClaims($claims,$now)?->role!=='editor')throw new RuntimeException('Valid claim rejected');
foreach([['active'=>false],['iss'=>'https://bad.example'],['azp'=>'shop'],['aud'=>['shop']],['exp'=>$now],['typ'=>'ID'],['resource_access'=>['shop'=>['roles'=>['cms-admin']]]]] as $bad)if($a->mapClaims(array_replace($claims,$bad),$now)!==null)throw new RuntimeException('Invalid claim accepted');
echo "OIDC claims tests passed\n";
