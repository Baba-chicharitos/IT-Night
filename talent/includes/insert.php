<?php 
session_start();
$data = json_decode($_POST["json"], true);
$answer = $data["Q1"] . ";" . $data["Q2"] . ";" . $data["Q3"] . ";" . $data["Q4"] . ";" .  $data["Q5"] . ";" . $data["Q6"] . ";" . $data["Q7"] . ";" . $data["Q8"];
if (count($data["passion[]"]) === 1){
    $passion = $data["passion[]"];
}else{
    $passion = "";
    foreach ($data["passion[]"] as $t){
        $passion .= $t.";";
    }
    $passion = trim($passion, ";");
}

if (count($data["projet_personnel[]"]) === 1){
    $projet_personnel = $data["projet_personnel[]"];
}else{
    $projet_personnel = "";
    foreach ($data["projet_personnel[]"] as $t){
        $projet_personnel .= $t.";";
    }
    $projet_personnel = trim($projet_personnel[], ";");
}

if (count($data["projet_professionel[]"]) === 1){
    $projet_professionel = $data["projet_professionel[]"];
}else{
    $projet_professionel = "";
    foreach ($data["projet_professionel[]"] as $t){
        $projet_professionel .= $t.";";
    }
    $projet_professionel = trim($projet_professionel, ";");
}
$login = $_SESSION['login'];

$stmt = $pdo -> prepare("INSERT INTO user_(login, password, name, passiont, projet_perso, projet_professionel, reponse) VALUES(?, ?, ?, ?, ?, ?, ?);" );
$stmt -> execute([$_SESSION['login'], $_SESSION['password'], $data["name"], $passion, $projet_personnel, $projet_professionel, $answer]);
session_destroy();
session_start();
$_SESSION['name'] = $data['name'];
$_SESSION['pp'] = 'default.png';
$_SESSION['id_user'] = $pdo -> lastInsertId();
header('Location: ../profile/')
?>