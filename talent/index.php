<?php 
session_start();
session_destroy();
if (isset($_GET["createUser"])){
    require_once './includes/create.php';
}else{
    require_once './includes/connect.php';
}
if (isset($_GET["erreur"])){
    $error = $_GET['erreur'] ?? '';
}else{
    $error = "";
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Talent</title>
</head>
<body>
    <form action=<?=$action?> method="POST">
        <?php display(); ?>
        <input type="submit" value="<?=$submit_value?>">
    </form>
    <p><?=$error ?></p>
</body>
</html>