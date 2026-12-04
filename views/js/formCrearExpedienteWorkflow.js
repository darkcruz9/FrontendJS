//Variables
import { cerrarModal } from "./btnCerrarModal.js";
const divModalPadre = document.querySelector('#modalPadre');

//Funciones
export async function creandoExpediente(e) {
    e.preventDefault();
    const form = document.querySelector('#formCrearExpedienteModal');
    console.log('Creando un expediente');
    //Capturamos los Datos
    const formData = new FormData(form);
    const datos = Object.fromEntries(formData.entries());
    //return console.log(datos);
    //Creamos la request
    const request = await fetch('http://127.0.0.1:3000/api/crear_expediente', {
        //const request = await fetch('http://127.0.0.1:3000/api/expedientesDinamicos/create', {
        method: 'POST',
        headers: {
            'authorization': `Bearer ${sessionStorage.getItem('token')}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    });
    const response = await request.json();

    if (!request.ok || request.status === 400) {
        alert('Error con los datos vuelve a intentarlo');
    }

    if (response.errorCode === 'CREATION_FAILED') {
        alert('Error al crear un expediente');
    }

    if (request.status === 200) {
        alert('Expediente Creado Satisfactoriamente');
        cerrarModal(divModalPadre);
        location.reload();
    }
}