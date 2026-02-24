<?php
    $action = "includes/create.php";
    $submit_value = "crée sont compte";
    echo '<script> const onSubmit = () => {
        location.replace("./")
    } </script>';
    function display(){
        echo '<input type="text" name="login" placeholder="saisissez un nom d\'utilisateur">';
        echo '<input type="password" name="password_1" placeholder="saisissez un mots de passe">';
        echo '<input type="password" name="password_2" placeholder="répétez le mots de passe">';
        echo '<input type="button" onClick=onSubmit() value="se connecter">';
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST'){
        require_once 'db.php';
        if ( !isset($_POST["login"]) && !isset($_POST["password_1"]) && !isset($_POST["password_2"])){
            header("Location: ../?erreur=tout les champs doivent être remplis");
            die();
        }
        $login = $_POST["login"] ?? '';
        $password = $_POST["password"] ?? '';
        $stmt = $pdo -> prepare("SELECT * FROM user_ WHERE login = ?;");
        $stmt -> execute([$login]); 
        if (!empty($stmt -> fetchAll())){
            header("Location: ../?erreur=login indisponible");
            die();
        }
        session_start();
        $_SESSION["temp_password"] = $password;
        $_SESSION["temp_login"] = $login;
        header("Location: ../parcours/");
        die();
    }
?>