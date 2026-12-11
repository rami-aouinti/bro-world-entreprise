<?php
declare(strict_types=1);
namespace App\Documentation;
final class DocumentationSettings
{
 public function defaults():array{return json_decode(file_get_contents(__DIR__.'/../../resources/documentation.json'),true,32,JSON_THROW_ON_ERROR);}
 public function validate(mixed $data):array{
  if(!is_array($data))throw new \InvalidArgumentException('Invalid guide');
  $out=[];
  foreach(['title'=>180,'description'=>500] as $field=>$max){
   foreach(['en','de','fr'] as $locale){$v=$data[$field][$locale]??null;if(!is_string($v)||mb_strlen($v)>$max||preg_match('/[\x00-\x1f\x7f]/u',$v)||($field==='title'&&trim($v)===''))throw new \InvalidArgumentException('Invalid translation');$out[$field][$locale]=trim($v);}
  }
  return $out;
 }
}
