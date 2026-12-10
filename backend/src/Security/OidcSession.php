<?php
declare(strict_types=1);
namespace App\Security;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Request;
final readonly class OidcSession
{
 public const NAME='__Host-bw-enterprise';
 public function __construct(#[Autowire('%kernel.secret%')]private string $secret){}
 public function cookie(string $token,int $expires):Cookie{
  $iv=random_bytes(12);$tag='';
  $cipher=openssl_encrypt(json_encode(['token'=>$token,'expires'=>$expires],JSON_THROW_ON_ERROR),'aes-256-gcm',hash('sha256','enterprise-session:'.$this->secret,true),OPENSSL_RAW_DATA,$iv,$tag,self::NAME);
  if($cipher===false)throw new \RuntimeException('Session encryption failed');
  $value=rtrim(strtr(base64_encode($iv.$tag.$cipher),'+/','-_'),'=');
  if(strlen($value)>3800)throw new \RuntimeException('Session cookie exceeds supported size');
  return Cookie::create(self::NAME,$value,$expires,'/',null,true,true,false,Cookie::SAMESITE_STRICT);
 }
 public function read(Request $r):?string{
  $value=$r->cookies->get(self::NAME);if(!is_string($value)||strlen($value)>3800)return null;
  $raw=base64_decode(strtr($value,'-_','+/'),true);if($raw===false||strlen($raw)<29)return null;
  $plain=openssl_decrypt(substr($raw,28),'aes-256-gcm',hash('sha256','enterprise-session:'.$this->secret,true),OPENSSL_RAW_DATA,substr($raw,0,12),substr($raw,12,16),self::NAME);
  if($plain===false)return null;
  $d=json_decode($plain,true);if(!is_array($d)||!is_int($d['expires']??null)||$d['expires']<=time()||!is_string($d['token']??null))return null;
  return $d['token'];
 }
 public function clear():Cookie{return Cookie::create(self::NAME,'',1,'/',null,true,true,false,Cookie::SAMESITE_STRICT);}
}
