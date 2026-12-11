<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/showcase')]
final readonly class ShowcaseController{
 public const PRODUCTS=['commerce','shopware','crm','workspace','helpdesk','connect'];
 public function __construct(private Connection $db,private AdminTokenAuthenticator $auth){}
 private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
 #[Route('',methods:['GET'])]
 public function list(Request $request):JsonResponse{
 if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
 $items=[];foreach($this->db->fetchAllAssociative('SELECT product,settings,revision FROM cms_showcase ORDER BY product') as $r)$items[$r['product']]=['settings'=>json_decode($r['settings'],true,32,JSON_THROW_ON_ERROR),'revision'=>(int)$r['revision']];
 return $this->json(['items'=>$items]);
 }
 #[Route('/{product}',methods:['PUT'])]
 public function save(Request $request,string $product):JsonResponse{
 $actor=$this->auth->authenticate($request);if(!$actor)return $this->json(['error'=>'unauthorized'],401);if($actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
 if(!in_array($product,self::PRODUCTS,true))return $this->json(['error'=>'unknown_product'],404);
 if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>65536)return $this->json(['error'=>'invalid_request'],400);
 try{$body=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);$items=$body['settings']??null;$revision=$body['revision']??null;if(!is_array($items)||!array_is_list($items)||count($items)>6||!is_int($revision)||$revision<0)throw new \InvalidArgumentException();
 $out=[];$seen=[];foreach($items as $item){$id=$item['mediaId']??null;if(!is_string($id)||!preg_match('/^[a-f0-9]{32}$/D',$id)||isset($seen[$id]))throw new \InvalidArgumentException();$seen[$id]=true;
 $m=$this->db->fetchAssociative('SELECT bytes,folder FROM cms_media WHERE id=?',[$id]);if(!$m||(int)$m['bytes']>2097152||$m['folder']!=='showcase/'.$product)throw new \InvalidArgumentException();
 $v=['mediaId'=>$id];foreach(['title','alt','description'] as $field)foreach(['en','de','fr'] as $l){$s=$item[$field][$l]??null;if(!is_string($s)||trim($s)===''||mb_strlen($s)>500||preg_match('/[\x00-\x1f\x7f]/u',$s))throw new \InvalidArgumentException();$v[$field][$l]=trim($s);}$out[]=$v;}
 }catch(\JsonException|\InvalidArgumentException){return $this->json(['error'=>'invalid_fields'],422);}
 return $this->db->transactional(function()use($product,$out,$revision,$actor){
 $this->db->executeStatement("INSERT INTO cms_showcase (product,settings,revision) VALUES (?,'[]',0) ON DUPLICATE KEY UPDATE product=product",[$product]);
 $current=$this->db->fetchOne('SELECT revision FROM cms_showcase WHERE product=? FOR UPDATE',[$product]);if((int)$current!==$revision)return $this->json(['error'=>'revision_conflict'],409);
 $this->db->update('cms_showcase',['settings'=>json_encode($out,JSON_THROW_ON_ERROR),'revision'=>$revision+1],['product'=>$product]);
 $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>'showcase_publish','content_id'=>0,'created_at'=>gmdate('Y-m-d H:i:s')]);return $this->json(['settings'=>$out,'revision'=>$revision+1]);
 });
 }
}
