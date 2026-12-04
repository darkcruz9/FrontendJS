//Creando un Expediente
import { creandoModal } from "./ventanaModal.js";
import { cerrarModal } from "./btnCerrarModal.js";
import { cargandoSelect } from "./cargandoSelect.js";
import { creandoExpedienteForm } from "./formCrearExpediente.js";
import { creandoExpediente } from "./formCrearExpedienteWorkflow.js";


export async function crearExpediente(e) {
    //async function crearExpediente(e) {
    e.preventDefault();
    let divModalPadre;
    console.log('Creando Expediente');
    const form = creandoExpedienteForm(await cargandoSelect(sessionStorage.getItem('token')), 'Crear Expediente');
    //console.log(form);
    const divAppendModal = document.querySelector('#ventanaModal');
    const title = 'Creando Expediente';
    divModalPadre = creandoModal(form, title);
    try {
        console.log("Creando Nuevo Expediente cargando nuevo modal");
        //console.log(divModalPadre);
        if (divModalPadre.style.display === 'none') {
            divModalPadre.style.display = 'flex';
        }
        if (divAppendModal.style.display === 'none') {
            divAppendModal.style.display = 'flex';
        }

        divAppendModal.appendChild(divModalPadre);

    } catch (error) {
        console.error('❌❌❌ ERROR GENERAL al crear expediente ❌❌❌');
        console.error(error.message);
        alert('❌❌❌ ERROR GENERAL al crear expediente ❌❌❌');
    }
    form.addEventListener('submit', creandoExpediente);
    const btnCerrar = form.querySelector('#btnCerrarModalCrearExpediente');
    btnCerrar.addEventListener('click', e => cerrarModal(e, divModalPadre, divAppendModal));
}