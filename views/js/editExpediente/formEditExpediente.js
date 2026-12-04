//FORM EDit Expediente
import { editandoExpedienteForm } from "../formCrearExpediente.js";
import { creandoModal } from "../ventanaModal.js";
import { cargandoSelect } from "../cargandoSelect.js";
import { abrirModal, cerrarModalListener } from "../btnCerrarModal.js";
import { btnEditarHandler } from "./formEditExpedienteHandler.js";

export function editExpediente(token, boton) {
    const idExp = boton.getAttribute('data-id');
    const tagExp = boton.getAttribute('data-idExp');
    boton.addEventListener('click', e => editarExpediente(e, token, idExp, tagExp));
}

async function editarExpediente(e, token, idExp, tagExp) {
    e.preventDefault();
    console.log('Editando Expediente');
    //Validamos el expediente exista
    const selectOption = await cargandoSelect(token);
    const editForm = editandoExpedienteForm(selectOption, 'Editando Expediente', idExp);
    //return console.log(editForm);
    const editFormExpediente = creandoModal(editForm, `Editar Expediente #${tagExp}`);
    const divModal = abrirModal(editFormExpediente);
    btnEditarHandler(token, editForm, divModal);
    const btnCerrar = document.querySelector('#btnCerrarModalCrearExpediente');
    btnCerrar.addEventListener('click', e => cerrarModalListener(e, editFormExpediente, divModal));
}