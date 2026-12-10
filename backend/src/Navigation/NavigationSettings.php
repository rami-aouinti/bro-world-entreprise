<?php
declare(strict_types=1);
namespace App\Navigation;
final class NavigationSettings
{
 public function defaults():array{return json_decode(file_get_contents(__DIR__.'/../../resources/navigation.json'),true,32,JSON_THROW_ON_ERROR);}
 private function text(mixed $v,int $limit):string{
  if(!is_string($v)||trim($v)===''||mb_strlen($v)>$limit||preg_match('/[\x00-\x1f\x7f]/u',$v))throw new \InvalidArgumentException('Invalid text');
  return trim($v);
 }
 public function validate(mixed $value):array{
  if(!is_array($value))throw new \InvalidArgumentException('Invalid navigation');
  $out=[];
  foreach(['header','footer'] as $key){
   $links=$value[$key]??null;
   if(!is_array($links)||!array_is_list($links)||count($links)<1||count($links)>4)throw new \InvalidArgumentException('Invalid menu');
   $seen=[];$out[$key]=[];
   foreach($links as $link){$target=$link['target']??null;if(!in_array($target,['solutions','technology','about','resources'],true)||isset($seen[$target]))throw new \InvalidArgumentException('Invalid target');$seen[$target]=true;$out[$key][]=['target'=>$target,'label'=>$this->text($link['label']??null,48)];}
  }
  $products=$value['products']??null;
  if(!is_array($products)||!array_is_list($products)||count($products)>6)throw new \InvalidArgumentException('Invalid products');
  $seen=[];foreach($products as $product){if(!in_array($product,['commerce','shopware','crm','workspace','helpdesk','connect'],true)||isset($seen[$product]))throw new \InvalidArgumentException('Invalid product');$seen[$product]=true;}
  if(!is_bool($value['showGithub']??null))throw new \InvalidArgumentException('Invalid visibility');
  return $out+['products'=>$products,'tagline'=>$this->text($value['tagline']??null,180),'showGithub'=>$value['showGithub']];
 }
}
