<?php 
session_start();
if (!isset($_SESSION['temp_password'])){
    header('Location: ../?erreur=vous n\'etes pas entrain de crée vôtre compte');
    die();
}
require_once '../includes/db.php';
$results = $pdo -> query('SELECT * FROM langue;') -> fetchAll();
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="../includes/parcours.js"></script> 
    <title>Parcours</title>
</head>
<body>
    <form id="form_name">
        <h1>Finition de l'inscription</h1>
        <input required type="text" name="name" id="name" placeholder="entrer vôtre nom">
        <input required type="button" value="suivant" onclick="get_name_form()"><br>
    </form>
    <form id="form_passion" hidden>
        <div id="passion_input">
            <input required type="text" name="passion[]" id="passion" placeholder="entrer une de vos passion"><input required type="button" onclick="add_passion()" value="+">
        </div>
        <input required type="button" value="suivant" onclick="get_passion_form()"><br>
    </form>
    <form id="form_projet_personnel" hidden>
        <div id="projet_personnel_input">
            <input required type="text" name="projet_personnel[]" id="projet_personnel" placeholder="entrer un de vos projet personnel"><input required type="button" onclick="add_projet_personnel()" value="+">
        </div>
        <input required type="button" value="suivant" onclick="get_projet_personnel_form()"><br>
    </form>
    <form id="form_projet_professionel" hidden>
        <div id="projet_professionel_input">
            <input required type="text" name="projet_professionel[]" id="projet_professionel" placeholder="entrer un de vos projet professionel"><input required type="button" onclick="add_projet_professionel()" value="+">
        </div>
        <input required type="button" value="suivant" onclick="get_projet_professionel_form()"><br>
    </form>
    <form id="form_langue" hidden>
            <select name="langue" id="langue">
                <?php foreach ($results as $row) { ?>
                    <option value="<?=$row['id'] ?>"><?=$row['langue'] ?></option> 
                <?php } ?>
            </select>
        <input required type="button" value="suivant" onclick="get_form_langue()">
    </form>
    <form id="form_Q1" hidden>
        <h1>petit quizz pour connaître vos habitudes de consomation d'internet</h1>
        <p>1-- quel service de mail utilisez vous ?</p>
        <input required type="radio" value="1a" name="Q1" id="1a"><label for="1a">gmail</label><br>
        <input required type="radio" value="1b" name="Q1" id="1b"><label for="1b">mail d'apple</label><br>
        <input required type="radio" value="1c" name="Q1" id="1c"><label for="1c">proton mail</label><br>
        <input required type="radio" value="1d" name="Q1" id="1d"><label for="1d">mail d'un opérateur téléphonique</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q1()">
    </form>
    <form id="form_Q2" hidden>
        <p>2-- quel service de cloud utilisez vous ?</p>
        <input required type="radio" value="2a" name="Q2" id="2a"><label for="2a">google drive</label><br>
        <input required type="radio" value="2b" name="Q2" id="2b"><label for="2b">icloud</label><br>
        <input required type="radio" value="2c" name="Q2" id="2c"><label for="2c">proton drive</label><br>
        <input required type="radio" value="2d" name="Q2" id="2d"><label for="2d">azure</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q2()">
    </form>
    <form id="form_Q3" hidden>
        <p>3-- quand vous devez faire un réunion, quel service utilisez vous ?</p>
        <input required type="radio" value="3a" name="Q3" id="3a"><label for="3a">zoom</label><br>
        <input required type="radio" value="3b" name="Q3" id="3b"><label for="3b">google meet</label><br>
        <input required type="radio" value="3c" name="Q3" id="3c"><label for="3c">teams</label><br>
        <input required type="radio" value="3d" name="Q3" id="3d"><label for="3d">proton meet</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q3()">
    </form>
    <form id="form_Q4" hidden>
        <p>4-- si vous devez réaliser un compte rendu quel logiciel utiliser vous par reflex ?</p>
        <input required type="radio" value="4a" name="Q4" id="4a"><label for="4a">word</label><br>
        <input required type="radio" value="4b" name="Q4" id="4b"><label for="4b">Google Docs</label><br>
        <input required type="radio" value="4c" name="Q4" id="4c"><label for="4c">Pages</label><br>
        <input required type="radio" value="4d" name="Q4" id="4d"><label for="4d">LibreOffice Writer</label><br>
        <input required type="radio" value="4e" name="Q4" id="4e"><label for="4e">Obsidiant</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q4()">
    </form>
    <form id="form_Q5" hidden>
        <p>5-- quand vous devez faire une recherche quel navigateur utiliser vous ?</p>
        <input required type="radio" value="5a" name="Q5" id="5a"><label for="5a">firefox</label><br>
        <input required type="radio" value="5b" name="Q5" id="5b"><label for="5b">chrome</label><br>
        <input required type="radio" value="5c" name="Q5" id="5c"><label for="5c">safari</label><br>
        <input required type="radio" value="5d" name="Q5" id="5d"><label for="5d">edge</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q5()">
    </form>
    <form id="form_Q6" hidden>
        <p>6-- si vous aviez une présentation à réaliser quel serait le premier logiciel auquel vous pensez  ?</p>
        <input required type="radio" value="6a" name="Q6" id="6a"><label for="6a">google slides</label><br>
        <input required type="radio" value="6b" name="Q6" id="6b"><label for="6b">canva</label><br>
        <input required type="radio" value="6c" name="Q6" id="6c"><label for="6c">LibreOffice Impress</label><br>
        <input required type="radio" value="6d" name="Q6" id="6d"><label for="6d">PowerPoint</label><br>
        <input required type="radio" value="6e" name="Q6" id="6e"><label for="6e">onlyoffice</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q6()">
    </form>
    <form id="form_Q7" hidden>
        <p>7-- quel est votre navigateur par défaut ?</p>
        <input required type="radio" value="7a" name="Q7" id="7a"><label for="7a">Qwant</label><br>
        <input required type="radio" value="7b" name="Q7" id="7b"><label for="7b">google</label><br>
        <input required type="radio" value="7c" name="Q7" id="7c"><label for="7c">bing</label><br>
        <input required type="radio" value="7d" name="Q7" id="7d"><label for="7d">DuckDuckGo</label><br>
        <input required type="radio" value="7e" name="Q7" id="7e"><label for="7e">Ecosia</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q7()">
    </form>
    <form id="form_Q8" hidden>
        <p>8-- quel IA utilisez vous de manière habituel ?</p>
        <input required type="radio" value="8a" name="Q8" id="8a"><label for="8a">Mistral</label><br>
        <input required type="radio" value="8b" name="Q8" id="8b"><label for="8b">Gemini</label><br>
        <input required type="radio" value="8c" name="Q8" id="8c"><label for="8c">ChatGPT</label><br>
        <input required type="radio" value="8d" name="Q8" id="8d"><label for="8d">Claude</label><br>
        <input required type="button" value="suivant" onclick="get_form_Q8()">
    </form>

</body>
</html>