let formulaire_final = {}

const obtenirFormulaireJSON = (formulaire) => {
    const formData = new FormData(formulaire);
    const dataObj = {};
    formData.forEach((value, key) => dataObj[key] = value);
    return dataObj;
}

const get_name_form = () =>{
    const formulaire = document.getElementById('form_name');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_passion').hidden = false;
    document.getElementById('form_name').hidden = true;
}

const add_passion = () => {
    const newInput = document.createElement('input');
    newInput.type = 'text';
    newInput.name = "passion[]";
    newInput.placeholder="entrer une de vos passion"
    document.getElementById('passion_input').appendChild(document.createElement('br'));
    document.getElementById('passion_input').appendChild(newInput);
};

const get_passion_form = () =>{
    const formulaire = document.getElementById('form_passion');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_projet_personnel').hidden = false;
    document.getElementById('form_passion').hidden = true;
}

const add_projet_personnel = () => {
    const newInput = document.createElement('input');
    newInput.type = 'text';
    newInput.name = "projet_personnel[]";
    newInput.placeholder="entrer un de vos projet_personnel"
    document.getElementById('projet_personnel_input').appendChild(document.createElement('br'));
    document.getElementById('projet_personnel_input').appendChild(newInput);
};

const get_projet_personnel_form = () =>{
    const formulaire = document.getElementById('form_projet_personnel');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_projet_professionel').hidden = false;
    document.getElementById('form_projet_personnel').hidden = true;
}

const add_projet_professionel = () => {
    const newInput = document.createElement('input');
    newInput.type = 'text';
    newInput.name = "projet_professionel[]";
    newInput.placeholder="entrer un de vos projet_professionel"
    document.getElementById('projet_professionel_input').appendChild(document.createElement('br'));
    document.getElementById('projet_professionel_input').appendChild(newInput);
};

const get_projet_professionel_form = () =>{
    const formulaire = document.getElementById('form_projet_professionel');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_langue').hidden = false;
    document.getElementById('form_projet_professionel').hidden = true;
}

const get_form_langue = () =>{
    const formulaire = document.getElementById('form_langue');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q1').hidden = false;
    document.getElementById('form_langue').hidden = true;
}

const get_form_Q1 = () =>{
    const formulaire = document.getElementById('form_Q1');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q2').hidden = false;
    document.getElementById('form_Q1').hidden = true;
}

const get_form_Q2 = () =>{
    const formulaire = document.getElementById('form_Q2');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q3').hidden = false;
    document.getElementById('form_Q2').hidden = true;
}

const get_form_Q3 = () =>{
    const formulaire = document.getElementById('form_Q3');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q4').hidden = false;
    document.getElementById('form_Q3').hidden = true;
}

const get_form_Q4 = () =>{
    const formulaire = document.getElementById('form_Q4');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q5').hidden = false;
    document.getElementById('form_Q4').hidden = true;
}

const get_form_Q5 = () =>{
    const formulaire = document.getElementById('form_Q5');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q6').hidden = false;
    document.getElementById('form_Q5').hidden = true;
}

const get_form_Q6 = () =>{
    const formulaire = document.getElementById('form_Q6');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q7').hidden = false;
    document.getElementById('form_Q6').hidden = true;
}

const get_form_Q7 = () =>{
    const formulaire = document.getElementById('form_Q7');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q8').hidden = false;
    document.getElementById('form_Q7').hidden = true;
}

const get_form_Q8 = () =>{
    const formulaire = document.getElementById('form_Q8');
    const jsonFormulaire = obtenirFormulaireJSON(formulaire);
    Object.assign(formulaire_final, jsonFormulaire);
    document.getElementById('form_Q8').hidden = true;
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "../includes/insert.php";

    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "json";
    input.value = JSON.stringify(formulaire_final);

    form.appendChild(input);
    document.body.appendChild(form);

    form.submit();
}

