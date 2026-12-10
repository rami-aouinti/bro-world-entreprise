<?php
declare(strict_types=1);
namespace App\Page;
final class PageSettings
{
 public function defaults():array{return json_decode(file_get_contents(__DIR__.'/../../resources/pages.json'),true,32,JSON_THROW_ON_ERROR);}
 public function validate(mixed $data):array
 {
  if(!is_array($data))throw new \InvalidArgumentException('Invalid page');
  $out=[];
  foreach(['title'=>180,'description'=>4000,'ctaLabel'=>80,'seoTitle'=>180,'seoDescription'=>320] as $k=>$max){
   if(!is_string($data[$k]??null)||mb_strlen($data[$k])>$max||preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u',$data[$k]))throw new \InvalidArgumentException('Invalid text');
   $out[$k]=trim($data[$k]);
  }
  if($out['title']===''||$out['description']===''||!in_array($data['ctaTarget']??null,['home','solutions','technology','about','resources'],true))throw new \InvalidArgumentException('Invalid page fields');
  return $out+['ctaTarget'=>$data['ctaTarget']];
 }
}
