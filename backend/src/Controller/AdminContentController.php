<?php
declare(strict_types=1);
namespace App\Controller;

use App\Entity\SolutionContent;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use App\Security\AdminTokenAuthenticator;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/solutions')]
final class AdminContentController
{
    public function __construct(
        private EntityManagerInterface $em,
        private AdminTokenAuthenticator $auth,
    ) {}

    private function response(array $data, int $status=200): JsonResponse
    {
        return new JsonResponse($data, $status, ['Cache-Control'=>'no-store']);
    }


    #[Route('', methods:['GET'])]
    public function list(Request $request): JsonResponse
    {
        if (!$this->auth->authenticate($request)) return $this->response(['error'=>'unauthorized'],401);
        $items=$this->em->getRepository(SolutionContent::class)->findBy([],['locale'=>'ASC','position'=>'ASC','slug'=>'ASC']);
        return $this->response(['items'=>array_map(static fn(SolutionContent $s)=>$s->toAdminArray(),$items)]);
    }

    #[Route('', methods:['POST'])]
    public function create(Request $request): JsonResponse
    {
        return $this->save($request,null);
    }

    #[Route('/{id}', requirements:['id'=>'[0-9]+'], methods:['PUT'])]
    public function update(Request $request,int $id): JsonResponse
    {
        return $this->save($request,$id);
    }

    private function save(Request $request,?int $id): JsonResponse
    {
        $actor=$this->auth->authenticate($request);
        if (!$actor) return $this->response(['error'=>'unauthorized'],401);
        if (!$actor->canEdit()) return $this->response(['error'=>'forbidden'],403);
        if ($request->getContentTypeFormat()!=='json') return $this->response(['error'=>'json_required'],415);
        if (strlen($request->getContent())>65536) return $this->response(['error'=>'payload_too_large'],413);
        try {$d=json_decode($request->getContent(),true,32,JSON_THROW_ON_ERROR);} catch(\JsonException){return $this->response(['error'=>'invalid_json'],400);}
        if (!is_array($d) || !is_string($d['slug']??null) || !is_string($d['locale']??null) || !is_string($d['title']??null) || !is_string($d['description']??null) || !is_bool($d['published']??null) || !is_int($d['position']??null)) return $this->response(['error'=>'invalid_fields'],422);
        if (trim($d['title'])==='' || mb_strlen($d['title'])>180 || trim($d['description'])==='' || mb_strlen($d['description'])>20000 || $d['position']<0 || $d['position']>10000) return $this->response(['error'=>'invalid_fields'],422);
        try {$candidate=new SolutionContent($d['slug'],$d['locale'],trim($d['title']),trim($d['description']));} catch(\InvalidArgumentException){return $this->response(['error'=>'invalid_slug_or_locale'],422);}
        $item=$id===null?$candidate:$this->em->find(SolutionContent::class,$id);
        if (!$item) return $this->response(['error'=>'not_found'],404);
        $item->slug=$candidate->slug;$item->locale=$candidate->locale;$item->title=$candidate->title;$item->description=$candidate->description;
        $item->published=$d['published'];$item->position=$d['position'];
        $this->em->persist($item);
        try {
            $this->em->wrapInTransaction(function() use ($item,$actor,$id): void {
                $this->em->flush();
                $this->em->getConnection()->insert('cms_audit',['actor'=>$actor->username,'action'=>$id===null?'create':'update','content_id'=>$item->getId(),'created_at'=>gmdate('Y-m-d H:i:s')]);
            });
        } catch(UniqueConstraintViolationException){return $this->response(['error'=>'duplicate_slug_locale'],409);}
        return $this->response($item->toAdminArray(),$id===null?201:200);
    }
}
