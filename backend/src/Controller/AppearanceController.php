<?php
declare(strict_types=1);
namespace App\Controller;
use App\Appearance\AppearanceSettings;
use App\Security\AdminTokenAuthenticator;
use Doctrine\DBAL\Connection;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
#[Route('/api/admin/appearance')]
final readonly class AppearanceController
{
    public function __construct(private Connection $db,private AdminTokenAuthenticator $auth,private AppearanceSettings $settings){}
    private function json(array $data,int $status=200):JsonResponse{return new JsonResponse($data,$status,['Cache-Control'=>'no-store']);}
    private function state(bool $lock=false):array
    {
        $row=$this->db->fetchAssociative('SELECT draft,published,revision FROM cms_appearance WHERE id=1'.($lock?' FOR UPDATE':''));
        return $row?['draft'=>json_decode($row['draft'],true,32,JSON_THROW_ON_ERROR),'published'=>json_decode($row['published'],true,32,JSON_THROW_ON_ERROR),'revision'=>(int)$row['revision']]:['draft'=>$this->settings->defaults(),'published'=>$this->settings->defaults(),'revision'=>0];
    }
    #[Route('',methods:['GET'])]
    public function get(Request $request):JsonResponse
    {
        if(!$this->auth->authenticate($request))return $this->json(['error'=>'unauthorized'],401);
        return $this->json($this->state());
    }
    #[Route('',methods:['PUT'])]
    public function save(Request $request):JsonResponse
    {
        $actor=$this->auth->authenticate($request);
        if(!$actor)return $this->json(['error'=>'unauthorized'],401);
        if(!$actor->canEdit())return $this->json(['error'=>'forbidden'],403);
        if($request->getContentTypeFormat()!=='json'||strlen($request->getContent())>8192)return $this->json(['error'=>'invalid_request'],400);
        try{$body=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);$draft=$this->settings->validate($body['settings']??null);}
        catch(\InvalidArgumentException|\JsonException){return $this->json(['error'=>'invalid_settings'],422);}
        $publish=$body['publish']??false;$revision=$body['revision']??null;
        if(!is_bool($publish)||!is_int($revision))return $this->json(['error'=>'invalid_revision'],422);
        if($publish&&$actor->role!=='admin')return $this->json(['error'=>'forbidden'],403);
        return $this->db->transactional(function()use($actor,$draft,$publish,$revision){
            $default=json_encode($this->settings->defaults(),JSON_THROW_ON_ERROR);
            $this->db->executeStatement('INSERT INTO cms_appearance (id,draft,published,revision,updated_by,updated_at) VALUES (1,?,?,0,?,UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE id=id',[$default,$default,$actor->username]);
            $current=$this->state(true);
            if($revision!==$current['revision'])return $this->json(['error'=>'revision_conflict'],409);
            $published=$publish?$draft:$current['published'];
            $next=$revision+1;
            $this->db->update('cms_appearance',['draft'=>json_encode($draft,JSON_THROW_ON_ERROR),'published'=>json_encode($published,JSON_THROW_ON_ERROR),'revision'=>$next,'updated_by'=>$actor->username,'updated_at'=>gmdate('Y-m-d H:i:s')],['id'=>1]);
            $this->db->insert('cms_audit',['actor'=>$actor->username,'action'=>$publish?'appearance_publish':'appearance_draft','content_id'=>1,'created_at'=>gmdate('Y-m-d H:i:s')]);
            return $this->json(['draft'=>$draft,'published'=>$published,'revision'=>$next]);
        });
    }
}
