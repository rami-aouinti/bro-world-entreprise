<?php
require __DIR__.'/../vendor/autoload.php';
use App\Security\OidcSession;
use Symfony\Component\HttpFoundation\Request;
$s=new OidcSession('test-secret');$c=$s->cookie('test-token',time()+60);
if(!$c->isHttpOnly()||!$c->isSecure()||$c->getSameSite()!=='strict')throw new RuntimeException('Unsafe cookie');
$r=new Request([],[],[],[OidcSession::NAME=>$c->getValue()]);
if($s->read($r)!=='test-token')throw new RuntimeException('Roundtrip failed');
$v=$c->getValue();$v[20]=$v[20]==='A'?'B':'A';
if($s->read(new Request([],[],[],[OidcSession::NAME=>$v]))!==null)throw new RuntimeException('Tampered cookie accepted');
if($s->read(new Request([],[],[],[OidcSession::NAME=>$s->cookie('old',time()-1)->getValue()]))!==null)throw new RuntimeException('Expired cookie accepted');
echo "Session tests passed\n";
