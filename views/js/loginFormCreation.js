//FORMULARION LOGIN
import { btnMaster } from "./botonMaster.js";
export function crearLoginForm() {
    console.log('Creando Formulario Login KOBRAL');
    console.log('###Usando el obsoleto DOMscripting###');
    //Creamos el form del login de form estatica
    const divForm = document.querySelector('#loginKobral');
    const form = document.querySelector('#loginFormKobral');
    const labelUser = document.createElement('LABEL');
    const inputEmail = document.createElement('INPUT');
    const labelPass = document.createElement('LABEL');
    const inputPass = document.createElement('INPUT');
    const formTitle = document.createElement('H1');
    //const btnSubmit = document.createElement('BUTTON');
    const btnSubmit = btnMaster('submitLogin', 'LOGIN');
    btnSubmit.disabled = true;
    btnSubmit.style.opacity = '65%';
    const divError = document.createElement('DIV');
    divError.id = 'divError';

    //Agregamos las propiedad necesarias
    //LABELEmail
    labelUser.textContent = 'Email Address:';
    labelUser.htmlFor = 'emailUsuario';//Agrega propiedad tipo for

    //LABELPass
    labelPass.textContent = 'Password:';
    labelPass.htmlFor = 'passUsuario';

    //INPUTEmails
    inputEmail.id = 'emailUsuario';
    inputEmail.type = 'email';
    inputEmail.name = 'emailUsuario';
    //INPUTPassword
    inputPass.id = 'passUsuario';
    inputPass.type = 'password';
    inputPass.name = 'passUsuario';

    //H1
    formTitle.textContent = 'Login Kobral APIs';
    formTitle.style.color = '#051D47';

    //BotonSUBMIT
    btnSubmit.textContent = 'LOGIN';
    btnSubmit.type = 'submit';
    //FormStyle
    form.style.backgroundColor = '#3A1661';
    form.style.display = 'flex';
    form.style.flexDirection = 'column';
    form.style.gap = '1rem';
    form.style.width = '500px';
    //console.log(labelUser, inputEmail);
    //Insertamos en el Div
    divForm.appendChild(formTitle);
    divForm.appendChild(form);
    //Insertamos en el Form
    form.appendChild(labelUser);
    form.appendChild(inputEmail);
    form.appendChild(divError);
    form.appendChild(labelPass);
    form.appendChild(inputPass);
    form.appendChild(btnSubmit);

    return form;
}

