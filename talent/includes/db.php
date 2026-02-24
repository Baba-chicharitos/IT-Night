<?php
    try {
        $host="localhost";
        $dbname = "NDLI";
        $user = 'app';
        $pass = 'Lugame@98';
        $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
        // Définir le mode d'erreur PDO sur Exception
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    } catch (PDOException $e) {
        echo 'database error, contact the administrator' . $e->getMessage();
        die;
    }
?>