<?php
declare(strict_types=1);
namespace App\Controller;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/media')]
final readonly class MediaController
{
    public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,#[Autowire('%kernel.project_dir%/var/media')] private string $directory){}
    private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
    #[Route('',methods:['GET'])]
    public function list(Request $request):JsonResponse
    {
        if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
        return $this->json(['items'=>$this->db->fetchAllAssociative('SELECT id,name,folder,alt_text,mime,bytes,width,height,created_at FROM cms_media ORDER BY created_at DESC,id LIMIT 500')]);
    }
    #[Route('',methods:['POST'])]
    public function upload(Request $request):JsonResponse
    {
        $actor=$this->auth->authenticate($request);
        if(!$actor)return $this->json(['error'=>'unauthorized'],401);
        if(!$actor->canEdit())return $this->json(['error'=>'forbidden'],403);
        $file=$request->files->get('file');
        $folder=$request->request->getString('folder','');
        $alt=$request->request->getString('alt','');
        if(strlen($folder)>240||($folder!==''&&!preg_match('~^[a-zA-Z0-9_-]+(?:/[a-zA-Z0-9_-]+)*$~D',$folder))||mb_strlen($alt)>250)return $this->json(['error'=>'invalid_metadata'],422);
        if(!$file instanceof UploadedFile||!$file->isValid()||$file->getSize()<1||$file->getSize()>5*1024*1024)return $this->json(['error'=>'invalid_file'],422);
        $info=@getimagesize($file->getPathname());
        $mime=(new \finfo(FILEINFO_MIME_TYPE))->file($file->getPathname());
        if(!$info||!in_array($mime,['image/png','image/jpeg','image/webp'],true)||$info['mime']!==$mime||$info[0]>4096||$info[1]>4096||$info[0]*$info[1]>12000000)return $this->json(['error'=>'unsupported_image'],422);
        $image=match($mime){'image/png'=>@imagecreatefrompng($file->getPathname()),'image/jpeg'=>@imagecreatefromjpeg($file->getPathname()),'image/webp'=>@imagecreatefromwebp($file->getPathname())};
        if(!$image)return $this->json(['error'=>'invalid_image'],422);
        if(!is_dir($this->directory)&&!mkdir($this->directory,0700,true)&&!is_dir($this->directory))throw new \RuntimeException('Media storage unavailable');
        $id=bin2hex(random_bytes(16));$path=$this->directory.'/'.$id;
        imagealphablending($image,false);imagesavealpha($image,true);
        $ok=match($mime){'image/png'=>imagepng($image,$path,6),'image/jpeg'=>imagejpeg($image,$path,90),'image/webp'=>imagewebp($image,$path,90)};
        unset($image);
        if(!$ok||!is_file($path)){@unlink($path);return $this->json(['error'=>'encoding_failed'],500);}
        chmod($path,0600);
        $bytes=filesize($path);
        if($bytes>10*1024*1024){unlink($path);return $this->json(['error'=>'encoded_image_too_large'],422);}
        $name=mb_substr(preg_replace('/[\x00-\x1F\x7F]/u','',basename($file->getClientOriginalName()))??'image',0,180);
        $row=['id'=>$id,'name'=>$name,'folder'=>$folder,'alt_text'=>$alt,'mime'=>$mime,'bytes'=>$bytes,'width'=>$info[0],'height'=>$info[1],'actor'=>$actor->username,'created_at'=>gmdate('Y-m-d H:i:s')];
        try{$this->db->insert('cms_media',$row);}catch(\Throwable $e){@unlink($path);throw $e;}
        return $this->json($row,201);
    }
    #[Route('/{id}/preview',requirements:['id'=>'[a-f0-9]{32}'],methods:['GET'])]
    public function preview(Request $request,string $id):Response
    {
        if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
        $row=$this->db->fetchAssociative('SELECT mime FROM cms_media WHERE id=?',[$id]);
        $path=$this->directory.'/'.$id;
        if(!$row||!is_file($path))return $this->json(['error'=>'not_found'],404);
        return new BinaryFileResponse($path,200,['Content-Type'=>$row['mime'],'Cache-Control'=>'private, no-store','X-Content-Type-Options'=>'nosniff','Content-Security-Policy'=>"default-src 'none'; sandbox"],false);
    }
}
