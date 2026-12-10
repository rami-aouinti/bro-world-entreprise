<?php
declare(strict_types=1);
namespace App\Controller;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
final class DocumentationController
{
    #[Route('/api/docs/openapi.json', methods:['GET'])]
    public function document():JsonResponse
    {
        return new JsonResponse(json_decode(file_get_contents(__DIR__.'/../../resources/openapi.json'),true,512,JSON_THROW_ON_ERROR));
    }
}
