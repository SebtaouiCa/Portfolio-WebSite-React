<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/autoload.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

// 🔒 Server-side validation
if (
    empty($data['name']) ||
    empty($data['email']) ||
    empty($data['message'])
) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid form data"
    ]);
    exit;
}

// Sanitize inputs
$name = htmlspecialchars(trim($data['name']));
$email = filter_var($data['email'], FILTER_VALIDATE_EMAIL);
$message = htmlspecialchars(trim($data['message']));

if (!$email) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid email address"
    ]);
    exit;
}

$mail = new PHPMailer(true);

try {
    // 🔧 SMTP CONFIG
    $mail->isSMTP();
    $mail->Host       = "mail.sebtaoui.ca";
    $mail->SMTPAuth   = true;
    $mail->Username   = "contact@sebtaoui.ca";
    $mail->Password   = "pwd";
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // ✉️ Email setup
    $mail->setFrom("contact@sebtaoui.ca", "Sebtaoui Portfolio");
    $mail->addAddress("sebtaoui.ca@gmail.com");
    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->Subject = "New Contact Message";
    $mail->Body = "
        <b>Name:</b> {$name}<br>
        <b>Email:</b> {$email}<br><br>
        <b>Message:</b><br>
        {$message}
    ";

    $mail->send();

    echo json_encode([
        "success" => true,
        "message" => "Message sent successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Mailer Error"
    ]);
}
