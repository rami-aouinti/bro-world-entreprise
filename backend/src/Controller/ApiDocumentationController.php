<?php
declare(strict_types=1);
namespace App\Controller;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
final class ApiDocumentationController
{
 #[Route('/api/docs/openapi.json',methods:['GET'])]
 public function spec():JsonResponse{
  $data=json_decode(file_get_contents(__DIR__.'/../../resources/openapi.json'),true,64,JSON_THROW_ON_ERROR);
  return new JsonResponse($data,200,['Cache-Control'=>'no-store','X-Content-Type-Options'=>'nosniff']);
 }
}
