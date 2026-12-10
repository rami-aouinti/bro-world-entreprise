<?php
declare(strict_types=1);
namespace App\Security;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\HttpClient\HttpClientInterface;
final readonly class OidcAuthenticator
{
 public function __construct(private HttpClientInterface $http,#[Autowire('%env(CMS_OIDC_ISSUER)%')]private string $issuer,#[Autowire('%env(CMS_OIDC_CLIENT_ID)%')]private string $client,#[Autowire('%env(CMS_OIDC_INTROSPECTION_SECRET)%')]private string $secret){}
 public function enabled():bool{return str_starts_with($this->issuer,'https://')&&$this->client!==''&&$this->secret!=='';}
 public function config():array{return ['enabled'=>$this->enabled(),'issuer'=>$this->enabled()?$this->issuer:'','clientId'=>$this->enabled()?$this->client:''];}
 public function authenticate(string $token):?AdminIdentity{
  if(!$this->enabled()||strlen($token)>16384||!preg_match('/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/D',$token))return null;
  try{
   $data=$this->http->request('POST',rtrim($this->issuer,'/').'/protocol/openid-connect/token/introspect',['auth_basic'=>[$this->client,$this->secret],'body'=>['token'=>$token,'token_type_hint'=>'access_token'],'timeout'=>5,'max_duration'=>8,'max_redirects'=>0])->toArray();
   return $this->mapClaims($data,time());
  }catch(\Throwable){return null;}
 }
 public function mapClaims(array $data,int $now):?AdminIdentity{
  if(($data['active']??null)!==true||($data['iss']??null)!==$this->issuer||($data['azp']??null)!==$this->client||($data['typ']??null)!=='Bearer'||!is_int($data['exp']??null)||$data['exp']<=$now||isset($data['nbf'])&&(!is_int($data['nbf'])||$data['nbf']>$now))return null;
  $aud=$data['aud']??[];if(is_string($aud))$aud=[$aud];
  if(!is_array($aud)||!in_array($this->client,$aud,true))return null;
  $sub=$data['sub']??null;if(!is_string($sub)||$sub==='')return null;
  $roles=$data['resource_access'][$this->client]['roles']??[];if(!is_array($roles))return null;
  foreach(['admin','editor','viewer'] as $role)if(in_array('cms-'.$role,$roles,true))return new AdminIdentity('oidc:'.hash('sha256',$sub),$role);
  return null;
 }
}
