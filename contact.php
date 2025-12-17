<?php
// contact.php - simple secure-ish handling for demo
header('Content-Type: application/json');

// Allow only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success'=>false,'message'=>'Method not allowed']);
  exit;
}

// Helper: sanitize
function clean($s){
  return htmlspecialchars(trim($s), ENT_QUOTES, 'UTF-8');
}

$name = isset($_POST['name']) ? clean($_POST['name']) : '';
$email = isset($_POST['email']) ? filter_var($_POST['email'], FILTER_SANITIZE_EMAIL) : '';
$subject = isset($_POST['subject']) ? clean($_POST['subject']) : 'Website Contact';
$message = isset($_POST['message']) ? clean($_POST['message']) : '';

if (!$name || !$email || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$message) {
  http_response_code(400);
  echo json_encode(['success'=>false,'message'=>'Please fill all required fields with valid info.']);
  exit;
}

// Build email
$to = 'muskan04v@gmail.com'; // <<--- CHANGE THIS to your real email
$mail_subject = "Contact form: " . $subject;
$body = "Name: $name\nEmail: $email\n\nMessage:\n$message\n";
$headers = "From: {$name} <{$email}>\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Attempt to send mail
$sent = false;
try {
  // Note: mail() requires properly configured mail on your server.
  $sent = mail($to, $mail_subject, $body, $headers);
} catch (Exception $e) {
  $sent = false;
}

if ($sent) {
  echo json_encode(['success'=>true,'message'=>'Thanks — your message has been sent.']);
} else {
  // If mail fails, still return helpful message (maybe log)
  http_response_code(500);
  echo json_encode(['success'=>false,'message'=>'Unable to send email from server. Please check server mail settings.']);
}
