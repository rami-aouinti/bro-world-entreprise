<?php
declare(strict_types=1);
namespace App\Appearance;
final class AppearanceSettings
{
    public function defaults():array{return json_decode(file_get_contents(__DIR__.'/../../resources/appearance.json'),true,32,JSON_THROW_ON_ERROR);}
    public function validate(mixed $value):array
    {
        if(!is_array($value))throw new \InvalidArgumentException('Invalid settings');
        $out=[];
        foreach(['primary','secondary','darkPrimary','darkSecondary'] as $key){
            if(!is_string($value[$key]??null)||!preg_match('/^#[a-fA-F0-9]{6}$/D',$value[$key]))throw new \InvalidArgumentException('Invalid color');
            $out[$key]=strtolower($value[$key]);
        }
        if(!is_int($value['radius']??null)||$value['radius']<4||$value['radius']>24)throw new \InvalidArgumentException('Invalid radius');
        if(!in_array($value['font']??null,['system','sans','serif'],true))throw new \InvalidArgumentException('Invalid font');
        if(!is_string($value['brand']??null)||trim($value['brand'])===''||mb_strlen($value['brand'])>40||preg_match('/[\x00-\x1f\x7f]/u',$value['brand']))throw new \InvalidArgumentException('Invalid brand');
        return $out+['radius'=>$value['radius'],'font'=>$value['font'],'brand'=>trim($value['brand'])];
    }
}
