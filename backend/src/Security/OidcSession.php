<?php
declare(strict_types=1);
namespace App\Security;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Request;
final readonly class OidcSession
{
 public const NAME='__Host-bw-enterprise';
 public function __construct(private Connection $db,#[Autowire('%kernel.secret%')]private string $secret){}
 private function key():string{return hash('sha256','enterprise-session-store-v2:'.$this->secret,true);}
 private function hash(Request $r):?string{
  $v=$r->cookies->get(self::NAME);return is_string($v)&&preg_match('/^[a-f0-9]{64}$/D',$v)?hash('sha256',$v):null;
 }
 public function cookie(string $token,int $expires,string $actor):Cookie{
  if($expires<=time()||strlen($token)>16384)throw new \InvalidArgumentException('Invalid session');
  $id=bin2hex(random_bytes(32));$hash=hash('sha256',$id);
  $iv=random_bytes(12);$tag='';
  $cipher=openssl_encrypt($token,'aes-256-gcm',$this->key(),OPENSSL_RAW_DATA,$iv,$tag,$hash);
  if($cipher===false)throw new \RuntimeException('Session encryption failed');
  $this->db->insert('cms_session',['session_hash'=>$hash,'actor'=>$actor,'encrypted_token'=>base64_encode($iv.$tag.$cipher),'created_at'=>gmdate('Y-m-d H:i:s'),'expires_at'=>gmdate('Y-m-d H:i:s',$expires)]);
  return Cookie::create(self::NAME,$id,$expires,'/',null,true,true,false,Cookie::SAMESITE_STRICT);
 }
 public function read(Request $r):?string{
  $hash=$this->hash($r);if(!$hash)return null;
  $row=$this->db->fetchAssociative('SELECT encrypted_token FROM cms_session WHERE session_hash=? AND expires_at>UTC_TIMESTAMP()',[$hash]);
  if(!$row)return null;
  $raw=base64_decode($row['encrypted_token'],true);if($raw===false||strlen($raw)<29)return null;
  $plain=openssl_decrypt(substr($raw,28),'aes-256-gcm',$this->key(),OPENSSL_RAW_DATA,substr($raw,0,12),substr($raw,12,16),$hash);
  return $plain===false?null:$plain;
 }
 public function revoke(Request $r):void{if($hash=$this->hash($r))$this->db->delete('cms_session',['session_hash'=>$hash]);}
 public function clear():Cookie{return Cookie::create(self::NAME,'',1,'/',null,true,true,false,Cookie::SAMESITE_STRICT);}
}
