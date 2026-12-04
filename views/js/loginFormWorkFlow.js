//Logica de acceso al sistema
//Variables
import { crearExpediente } from "./creandoExpediente.js";
import { cargarExpedientes } from "./listandoExpedientes.js";
import { crearLoginForm } from "./loginFormCreation.js";

const form = crearLoginForm();
const inputEmail = form.querySelector('#emailUsuario');
const btnSubmit = form.querySelector('#submitLogin');

//Eventos
console.log('Porque algo LOGINWORKFLOW debuguin');
if (document.readyState !== 'loading') {
    cargarSession();
} else {
    document.addEventListener('DOMContentLoaded', cargarSession());
}

export function loginKobral() {
    form.addEventListener('submit', loginKobralEvent);
    inputEmail.addEventListener('blur', validar);
}

//funciones
async function loginKobralEvent(e) {
    e.preventDefault();
    //capturamos los datos del form
    console.log('Click on Submit boton');
    const formData = new FormData(form);
    const debuggingFormData = Object.fromEntries(formData.entries());
    //console.log(debuggingFormData);
    //console.log(inputEmail);
    //Creamos la peticion
    const request = await fetch('http://127.0.0.1:3000/auth/login', {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(debuggingFormData)
    });
    //console.log(inputEmail.textContent);
    const respuesta = await request.json();
    //return console.log(respuesta);
    if (!request.ok || request.status === 400) {
        alert(respuesta.message);
    }
    if (request.status === 200) {
        localStorage.setItem('token', respuesta.data);
        sessionStorage.setItem('token', respuesta.data);
        sessionStorage.setItem('user', respuesta.emailUsuario);
        alert("Login Completed");
        location.reload();
        cargarExpedientes(respuesta.data);
        // var btnCrearExpediente = document.querySelector('#btnCrearExpediente');


        // crearExpedienteModal(form);
    }
}

function validar(e) {
    //Email REGEX
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    if (e.target.value === '') {
        console.error('Campo Email no puede ir vacio');
        errorMessage('Campo Email no puede ir vacio');
        return;
    }
    if (!regex.test(e.target.value)) {
        console.error('Email no valido');
        errorMessage('Email no Valido');
        return;
    }
    btnSubmit.disabled = false;
    btnSubmit.style.opacity = '100%';
}

function errorMessage(message) {
    const div = form.querySelector('#divError');
    const error = document.createElement('P');
    error.style.backgroundColor = '#eb3434';
    error.style.color = '#fcfeff';
    error.style.textTransform = 'uppercase';
    error.textContent = message;
    div.appendChild(error);
    setTimeout(() => {
        error.remove();
    }, 1500);
}

function cargarSession() {
    console.log('Porque algo hermoso');
    var userSession = sessionStorage.getItem('user');
    inputEmail.value = (userSession) ? `${userSession}` : '';
    if (sessionStorage.getItem('token')) {
        console.log('Cargando Expedientes desde la session');
        cargarExpedientes(sessionStorage.getItem('token'));
        var btnCrearExpediente = document.querySelector('#btnCrearExpediente');
        btnCrearExpediente.addEventListener('click', crearExpediente);
    }
}

