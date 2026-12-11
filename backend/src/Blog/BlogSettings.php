<?php
declare(strict_types=1);
namespace App\Blog;
final class BlogSettings
{
 public function defaults():array{return json_decode(file_get_contents(__DIR__.'/../../resources/blog.json'),true,32,JSON_THROW_ON_ERROR);}
 private function text(mixed $v,int $max):string{
  if(!is_string($v)||trim($v)===''||mb_strlen($v)>$max||preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u',$v))throw new \InvalidArgumentException('Invalid text');
  return trim($v);
 }
 public function category(mixed $value):string{if(!in_array($value,['architecture','integration','delivery'],true))throw new \InvalidArgumentException('Invalid category');return $value;}
 public function validate(mixed $data):array{
  if(!is_array($data)||!is_array($data['sections']??null)||!array_is_list($data['sections'])||count($data['sections'])!==3)throw new \InvalidArgumentException('Invalid article');
  $sections=[];foreach($data['sections'] as $s){if(!is_array($s)||!array_is_list($s)||count($s)!==2)throw new \InvalidArgumentException('Invalid section');$sections[]=[$this->text($s[0],180),$this->text($s[1],4000)];}
  $out=['title'=>$this->text($data['title']??null,180),'intro'=>$this->text($data['intro']??null,320),'sections'=>$sections];if(array_key_exists('category',$data))$out['category']=$this->category($data['category']);return $out;
 }
}
