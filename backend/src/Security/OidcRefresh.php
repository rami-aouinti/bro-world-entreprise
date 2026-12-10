<?php
declare(strict_types=1);
namespace App\Security;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\HttpClient\HttpClientInterface;
final readonly class OidcRefresh
{
 public function __construct(private HttpClientInterface $http,private OidcAuthenticator $oidc,#[Autowire('%env(CMS_OIDC_INTROSPECTION_SECRET)%')]private string $secret){}
 public function renew(string $refresh,string $actor):?array{
  $c=$this->oidc->config();if(!$c['enabled'])return null;
  try{
   $d=$this->http->request('POST',$c['issuer'].'/protocol/openid-connect/token',['auth_basic'=>[$c['clientId'],$this->secret],'body'=>['grant_type'=>'refresh_token','refresh_token'=>$refresh],'timeout'=>5,'max_duration'=>8,'max_redirects'=>0])->toArray();
   $access=$d['access_token']??null;$next=$d['refresh_token']??$refresh;$ttl=$d['expires_in']??null;
   if(!is_string($access)||!is_string($next)||strlen($next)>16384||!is_int($ttl)||$ttl<=0||$this->oidc->authenticate($access)?->username!==$actor)return null;
   return ['access'=>$access,'refresh'=>$next,'ttl'=>min($ttl,3600)];
  }catch(\Throwable){return null;}
 }
}
