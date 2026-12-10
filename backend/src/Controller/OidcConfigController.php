<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\OidcAuthenticator;
use App\Security\OidcSession;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Contracts\HttpClient\HttpClientInterface;
final readonly class OidcConfigController
{
 public function __construct(private OidcAuthenticator $oidc,private HttpClientInterface $http,private OidcSession $session,#[Autowire('%env(CMS_OIDC_INTROSPECTION_SECRET)%')]private string $secret){}
 #[Route('/api/v1/oidc/config',methods:['GET'])]
 public function config():JsonResponse{return new JsonResponse($this->oidc->config(),200,['Cache-Control'=>'no-store']);}
 #[Route('/api/v1/oidc/exchange',methods:['POST'])]
 public function exchange(Request $r):JsonResponse{
  $headers=['Cache-Control'=>'no-store'];$config=$this->oidc->config();
  if(!$config['enabled'])return new JsonResponse(['error'=>'disabled'],503,$headers);
  if($r->headers->get('Origin')!=='https://bro-world.de'||$r->getContentTypeFormat()!=='json'||strlen($r->getContent())>8192)return new JsonResponse(['error'=>'invalid_request'],400,$headers);
  try{
   $d=json_decode($r->getContent(),true,8,JSON_THROW_ON_ERROR);
   if(!is_string($d['code']??null)||strlen($d['code'])>4096||!is_string($d['verifier']??null)||!preg_match('/^[A-Za-z0-9_-]{43,128}$/D',$d['verifier']))return new JsonResponse(['error'=>'invalid_request'],400,$headers);
   $data=$this->http->request('POST',$config['issuer'].'/protocol/openid-connect/token',['auth_basic'=>[$config['clientId'],$this->secret],'body'=>['grant_type'=>'authorization_code','code'=>$d['code'],'code_verifier'=>$d['verifier'],'redirect_uri'=>'https://bro-world.de/admin/'],'timeout'=>5,'max_duration'=>8,'max_redirects'=>0])->toArray();
   $token=$data['access_token']??null;
   if(!is_string($token)||!($identity=$this->oidc->authenticate($token)))return new JsonResponse(['error'=>'forbidden'],403,$headers);
   $ttl=$data['expires_in']??null;
   if(!is_int($ttl)||$ttl<=0)return new JsonResponse(['error'=>'invalid_expiry'],401,$headers);
   $response=new JsonResponse(['connected'=>true],200,$headers);
   $this->session->revoke($r);
   $response->headers->setCookie($this->session->cookie($token,time()+min($ttl,3600),$identity->username,is_string($data['refresh_token']??null)?$data['refresh_token']:null));
   return $response;
  }catch(\Throwable){return new JsonResponse(['error'=>'exchange_failed'],401,$headers);}
 }
 #[Route('/api/v1/oidc/session',methods:['GET'])]
 public function session(Request $r):JsonResponse{
  $token=$this->session->read($r);$identity=$token?$this->oidc->authenticate($token):null;
  return new JsonResponse(['connected'=>$identity!==null],200,['Cache-Control'=>'no-store']);
 }
 #[Route('/api/v1/oidc/logout',methods:['POST'])]
 public function logout(Request $r):JsonResponse{
  if($r->headers->get('Origin')!=='https://bro-world.de')return new JsonResponse(['error'=>'forbidden'],403,['Cache-Control'=>'no-store']);
  $config=$this->oidc->config();
  $global=$r->query->getBoolean('global',false);
  $url=null;
  if($global&&$config['enabled']){
   $url=$config['issuer'].'/protocol/openid-connect/logout?'.http_build_query(['client_id'=>$config['clientId'],'post_logout_redirect_uri'=>'https://bro-world.de/admin/'],'','&',PHP_QUERY_RFC3986);
  }
  $response=new JsonResponse(['connected'=>false,'logoutUrl'=>$url],200,['Cache-Control'=>'no-store']);
  $this->session->revoke($r);
  $response->headers->setCookie($this->session->clear());return $response;
 }
}
