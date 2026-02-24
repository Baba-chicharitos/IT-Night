<?php 
    $action = "includes/connect.php";
    $submit_value = "se connecter";
    function display(){
        echo '<script> const onSubmit = () => {
            location.replace("./?createUser=true")
        } </script>';
        echo '<input type="text" name="login" placeholder="saisissez un nom d\'utilisateur">';
        echo '<input type="password" name="password" placeholder="saisissez un mots de passe">';
        echo '<input type="button" onClick=onSubmit() value="crée un compte">';
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST'){
        require_once 'db.php';
        if ( !isset($_POST["login"]) && !isset($_POST["password"])){
            header("Location: ../?erreur=tout les champs doivent être remplis");
            die();
        }
        $login = $_POST["login"] ?? '';
        $password = $_POST["password"] ?? '';
        $stmt = $pdo -> prepare("SELECT * FROM user_ WHERE login = ? AND password = ?;");
        $stmt -> execute([$login, $password]); 
        $results = $stmt -> fetchAll();
        if (empty($results)) {header("Location: ../?erreur=login ou mots de passe invalide");die();}
        session_start();
        $_SESSION['id_user'] = $results['id'];
        $_SESSION['name'] = $results['name'];
        $_SESSION['pp'] = $results['pp'];
        header('Location: ../profile/');
        die();
    }
?>