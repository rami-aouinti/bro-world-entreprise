<?php
declare(strict_types=1);
namespace App\Notification;
use Symfony\Component\Mime\Email;
final class ContactEmailFactory
{
 public function create(array $job,string $from,string $admin):Email{
  $locale=$job['locale'];
  if($job['kind']==='admin_alert'){$to=$admin;$subject='New Bro World inquiry';$text='A new inquiry is available in the private CMS inbox. Reference: '.$job['lead_id'];}
  else{
   $to=$job['email'];
   [$subject,$text]=match($locale){
    'de'=>['Ihre Anfrage bei Bro World','Vielen Dank für Ihre Anfrage. Wir haben Ihre Nachricht erhalten.'],
    'fr'=>['Votre demande Bro World','Merci pour votre demande. Nous avons bien reçu votre message.'],
    default=>['Your Bro World inquiry','Thank you for your inquiry. We have received your message.']
   };
  }
  $html='<html><body><h2>Bro World</h2><p>'.htmlspecialchars($text,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8').'</p></body></html>';
  return (new Email())->from($from)->to($to)->subject($subject)->text($text)->html($html);
 }
}
