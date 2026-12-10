<?php
declare(strict_types=1);
namespace App\Controller;
use App\Entity\SolutionContent;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Log\LoggerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

final class ContentController
{
    #[Route('/health/live', methods: ['GET'])]
    public function live(): JsonResponse { return new JsonResponse(['status'=>'up']); }

    #[Route('/health/ready', methods: ['GET'])]
    public function ready(EntityManagerInterface $em, LoggerInterface $logger): JsonResponse
    {
        try { $em->getConnection()->executeQuery('SELECT 1'); }
        catch (\Throwable $e) { $logger->error('CMS readiness database check failed', ['exception'=>$e::class,'code'=>$e->getCode()]); return new JsonResponse(['status'=>'down'], 503); }
        return new JsonResponse(['status'=>'up']);
    }

    #[Route('/api/v1/{locale}/solutions', requirements: ['locale'=>'en|de|fr'], methods: ['GET'])]
    public function list(string $locale, EntityManagerInterface $em): JsonResponse
    {
        $items = $em->getRepository(SolutionContent::class)->findBy(['locale'=>$locale,'published'=>true], ['position'=>'ASC','slug'=>'ASC']);
        return new JsonResponse(['items'=>array_map(static fn(SolutionContent $s)=>$s->toPublicArray(), $items)]);
    }

    #[Route('/api/v1/{locale}/solutions/{slug}', requirements: ['locale'=>'en|de|fr','slug'=>'[a-z0-9-]+'], methods: ['GET'])]
    public function detail(string $locale, string $slug, EntityManagerInterface $em): JsonResponse
    {
        $item = $em->getRepository(SolutionContent::class)->findOneBy(['locale'=>$locale,'slug'=>$slug,'published'=>true]);
        return $item ? new JsonResponse($item->toPublicArray()) : new JsonResponse(['error'=>'not_found'],404);
    }
}
