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
 public function __construct(private Connection $db,#[Autowire('%kernel.secret%')]private string $secret,private ?OidcRefresh $refreshService=null){}
 private function key():string{return hash('sha256','enterprise-session-store-v2:'.$this->secret,true);}
 private function hash(Request $r):?string{
  $v=$r->cookies->get(self::NAME);return is_string($v)&&preg_match('/^[a-f0-9]{64}$/D',$v)?hash('sha256',$v):null;
 }
 public function cookie(string $token,int $expires,string $actor,?string $refresh=null):Cookie{
  if($expires<=time()||strlen($token)>16384)throw new \InvalidArgumentException('Invalid session');
  $id=bin2hex(random_bytes(32));$hash=hash('sha256',$id);
  $encrypted=$this->encrypt($token,$hash);
  if($refresh!==null&&($refresh===''||strlen($refresh)>16384))throw new \InvalidArgumentException('Invalid refresh token');
  $absolute=$refresh===null?$expires:time()+28800;
  $idle=$refresh===null?$expires:min($absolute,time()+1800);
  $this->db->insert('cms_session',['session_hash'=>$hash,'actor'=>$actor,'encrypted_token'=>$encrypted,'encrypted_refresh'=>$refresh===null?null:$this->encrypt($refresh,$hash.':refresh'),'access_expires_at'=>gmdate('Y-m-d H:i:s',$expires),'absolute_expires_at'=>gmdate('Y-m-d H:i:s',$absolute),'created_at'=>gmdate('Y-m-d H:i:s'),'expires_at'=>gmdate('Y-m-d H:i:s',$idle)]);
  return Cookie::create(self::NAME,$id,$absolute,'/',null,true,true,false,Cookie::SAMESITE_STRICT);
 }
 private function encrypt(string $token,string $aad):string{
  $iv=random_bytes(12);$tag='';$cipher=openssl_encrypt($token,'aes-256-gcm',$this->key(),OPENSSL_RAW_DATA,$iv,$tag,$aad);
  if($cipher===false)throw new \RuntimeException('Encryption failed');return base64_encode($iv.$tag.$cipher);
 }
 private function decrypt(string $value,string $aad):?string{
  $raw=base64_decode($value,true);if($raw===false||strlen($raw)<29)return null;
  $plain=openssl_decrypt(substr($raw,28),'aes-256-gcm',$this->key(),OPENSSL_RAW_DATA,substr($raw,0,12),substr($raw,12,16),$aad);
  return $plain===false?null:$plain;
 }
 public function read(Request $r):?string{
  $hash=$this->hash($r);if(!$hash)return null;
  return $this->db->transactional(function()use($hash){
   $row=$this->db->fetchAssociative('SELECT * FROM cms_session WHERE session_hash=? AND expires_at>UTC_TIMESTAMP() FOR UPDATE',[$hash]);
   if(!$row)return null;
   $token=$this->decrypt($row['encrypted_token'],$hash);if(!$token)return null;
   if($row['encrypted_refresh']===null)return $token;
   $now=time();$absolute=strtotime($row['absolute_expires_at'].' UTC');
   if($absolute<=$now)return null;
   $updates=['expires_at'=>gmdate('Y-m-d H:i:s',min($absolute,$now+1800))];
   if(strtotime($row['access_expires_at'].' UTC')<=$now+60){
    $refresh=$this->decrypt($row['encrypted_refresh'],$hash.':refresh');
    $next=$refresh?$this->refreshService?->renew($refresh,$row['actor']):null;
    if(!$next){$this->db->delete('cms_session',['session_hash'=>$hash]);return null;}
    $token=$next['access'];$updates['encrypted_token']=$this->encrypt($token,$hash);$updates['encrypted_refresh']=$this->encrypt($next['refresh'],$hash.':refresh');$updates['access_expires_at']=gmdate('Y-m-d H:i:s',time()+$next['ttl']);
   }
   $this->db->update('cms_session',$updates,['session_hash'=>$hash]);return $token;
  });
 }
 public function revoke(Request $r):void{if($hash=$this->hash($r))$this->db->delete('cms_session',['session_hash'=>$hash]);}
 public function clear():Cookie{return Cookie::create(self::NAME,'',1,'/',null,true,true,false,Cookie::SAMESITE_STRICT);}
}
