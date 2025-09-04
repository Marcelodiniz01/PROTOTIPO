<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    function clean_input($data) {
        return htmlspecialchars(stripslashes(trim($data)));
    }

    $nome = clean_input($_POST['name']);
    $email = clean_input($_POST['email']);
    $mensagem = clean_input($_POST['message']);

    if (empty($nome) || empty($email) || empty($mensagem)) {
        die("Por favor, preencha todos os campos.");
    }

    $to = "marcelomdiniz09@gmail.com";

    $subject = "Nova mensagem do site";

    $body = "Você recebeu uma nova mensagem do seu site:\n\n";
    $body .= "Nome: $nome\n";
    $body .= "Email: $email\n";
    $body .= "Mensagem:\n$mensagem\n";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {

        header("Location: obrigado.html");
        exit();
    } else {
        echo "Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.";
    }

} else {
    echo "Método inválido.";
}
?>