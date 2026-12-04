//Creamos el formulario
import { creandoModal } from "../ventanaModal.js";
import { abrirModal,  cerrarModalListener } from "../btnCerrarModal.js";
import { btnMaster, btnMasterCerrar } from "../botonMaster.js";
import { btnSubmitHandler } from "./formSubmitHandler.js";

export function formUploadFiles(token, elemento) {
    let id = elemento.getAttribute('data-id');
    elemento.addEventListener('click', e => creandoFormulario(e, id, token));
}

async function creandoFormulario(e, id, token) {
    e.preventDefault();
    console.log('Hey Building new Function\n');
    console.log('GAMBARE');
    //Creamos el formulario
    const formUploadFile = document.createElement('FORM');
    formUploadFile.id = 'formUploadFile';
    formUploadFile.style.backgroundColor = 'cornflowerblue';
    formUploadFile.style.padding = '2rem';
    //Hacemos la peticion para comprobar el IDEXP
    try {
        const request = await fetch(`http://127.0.0.1:3000/api/expediente/id`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ _id: id })
        });

        const response = await request.json();
        //return console.log(response);
        if (request.ok) {
            alert(response.message);
            var idExp = response.expediente.idExp;
            var expId = response.expediente._id;
        }

    } catch (error) {
        console.error(error.message);
        console.error(error.stack);
    }

    var title = `Upload File to expediente ${idExp}`;
    //Creamos los componentes
    //DIV
    const divSectionExpId = document.createElement('DIV');
    const divSectionNombreArchivo = document.createElement('DIV');
    const divSectionDescripcionArchivo = document.createElement('DIV');
    const divinputFile = document.createElement('DIV');
    const divSectionBtnSubmit = document.createElement('DIV');
    //LABEL
    const labelExpedienteId = document.createElement('LABEL');
    labelExpedienteId.textContent = 'Numero Expediente: ';
    labelExpedienteId.htmlFor = 'IdExpDoc';
    const labelNombreArchivo = document.createElement('LABEL');
    labelNombreArchivo.textContent = 'Nombre Archivo: ';
    labelNombreArchivo.htmlFor = 'nombreArchivo';
    const labelDescripcionArchivo = document.createElement('LABEL');
    labelDescripcionArchivo.textContent = 'Descripcion Archivo: ';
    labelDescripcionArchivo.htmlFor = 'descripcionArchivo';
    //INPUT
    const inputExpedienteId = document.createElement('INPUT');
    inputExpedienteId.value = idExp;
    inputExpedienteId.id = 'idExpDoc';
    inputExpedienteId.name = 'idExpDoc';
    const inputNombreArchivo = document.createElement('INPUT');
    inputNombreArchivo.type = 'text';
    inputNombreArchivo.id = 'nombreArchivo';
    inputNombreArchivo.name = 'nombreArchivo';
    const inputDescripcionArchivo = document.createElement('INPUT');
    inputDescripcionArchivo.id = 'descripcionArchivo';
    inputDescripcionArchivo.name = 'descripcionArchivo';
    inputDescripcionArchivo.type = 'text';
    const inputUploadFile = document.createElement('INPUT');
    inputUploadFile.type = 'file';
    inputUploadFile.id = 'archivo';
    inputUploadFile.name = 'archivo';

    const inputId = document.createElement('INPUT');
    inputId.type = 'hidden';
    inputId.value = `${expId}`;
    inputId.name = '_id';
    inputId.id = '_id';

    //BUTTON
    const btnFormateadoSubmit = btnMaster('btnUploadFile', 'Subir Archivo');
    const btnCerrarModal = btnMasterCerrar('btnUploadFileCerrar');

    //APPEND

    divSectionExpId.appendChild(labelExpedienteId);
    divSectionExpId.appendChild(inputExpedienteId);
    divSectionExpId.appendChild(inputId);

    divSectionNombreArchivo.appendChild(labelNombreArchivo);
    divSectionNombreArchivo.appendChild(inputNombreArchivo);

    divSectionDescripcionArchivo.appendChild(labelDescripcionArchivo);
    divSectionDescripcionArchivo.appendChild(inputDescripcionArchivo);

    divinputFile.appendChild(inputUploadFile);
    divSectionBtnSubmit.appendChild(btnFormateadoSubmit);
    divSectionBtnSubmit.appendChild(btnCerrarModal);
    formUploadFile.appendChild(divSectionExpId);
    formUploadFile.appendChild(divSectionNombreArchivo);
    formUploadFile.appendChild(divSectionDescripcionArchivo);
    formUploadFile.appendChild(divinputFile);
    formUploadFile.appendChild(divSectionBtnSubmit);
    //return console.log(formUploadFile);
    const divPadre = creandoModal(formUploadFile, title);

    //Seleccionamos el divModal
    const divAppendModal = document.querySelector('#ventanaModal');
    //Abrimos el modal
    abrirModal(divPadre, divAppendModal);
    //Capturamos el submission
    const alldivs = document.querySelectorAll('#formUploadFile div');
    alldivs.forEach(div => div.style.margin = '1rem');
    btnSubmitHandler(token, formUploadFile, divPadre, divAppendModal);
    //Cerramos el modal
    btnCerrarModal.addEventListener('click', e => cerrarModalListener(e, divPadre, divAppendModal));
}