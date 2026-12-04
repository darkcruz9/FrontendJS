import { btnMaster, btnMasterCerrar } from "../botonMaster.js";
import { abrirModal, cerrarModal } from "../btnCerrarModal.js";
import { creandoModal } from "../ventanaModal.js";
import { loadingOptionsUsers } from './cargarndoSelectUsuarios.js';
var token = localStorage.getItem('token');
//Compartir Expediente Form
export function shareFolder(boton, selected, expedientes, padre) {
    var idExp = boton.getAttribute('data-id');
    boton.addEventListener('click', e => compartirExpediente(e, idExp, selected, expedientes, padre));
}

async function compartirExpediente(e, idExp, selected, expedientes) {
    e.preventDefault();
    console.log('Click Compartir Expediente');
    //console.log(expedientes.filter(exp => exp._id === ));
    const expList = expedientes.listaExpedientes;
    const expSelected = expList.filter(exp => selected.includes(exp._id));
    console.log(expSelected);

    //Creamos el form del modal
    const formCompartirExpediente = document.createElement('FORM');
    var label = document.createElement('LABEL');
    var listaForm = document.createElement('UL');
    listaForm.style.listStyle = 'none';

    var title = document.createElement('P');
    title.id = 'listaExpediente';
    title.textContent = 'Lista Expediente';
    //Insertamos los Expediente seleccionados
    expSelected.forEach(exp => {
        const expTitle = document.createElement('LI');
        expTitle.style.display = 'flex';
        expTitle.style.justifyContent = 'space-between';
        expTitle.innerHTML = `
        <img src="/icons/toilet-paper_1038652.png" alt="Imagen Expediente" width="30" height="30">
        <p style="order 1;"> ${exp.idExp}</p>`
        listaForm.appendChild(expTitle);

    });
    const selectUsuarios = await loadingOptionsUsers(token); //Async function se carga information de la BD
    const btnCompartirExpediente = btnMaster('btnCompartirExpediente', 'Compartir Expediente');
    const btnCerrarCompartir = btnMasterCerrar('btnCerrarCompartir');
    //Cargando Select 
    label.htmlFor = 'usuariosCompartidos';
    label.textContent = 'Usuarios ';
    formCompartirExpediente.appendChild(title);
    formCompartirExpediente.appendChild(listaForm);
    formCompartirExpediente.appendChild(label);
    //Inyectamos el ELemento en el FORM
    // return console.log(selectUsuarios);
    formCompartirExpediente.appendChild(selectUsuarios);
    formCompartirExpediente.appendChild(btnCompartirExpediente);
    formCompartirExpediente.appendChild(btnCerrarCompartir);
    const divPadre = creandoModal(formCompartirExpediente, 'Compartir Expedientes');
    //console.log(divPadre);
    abrirModal(divPadre);
    // const request = await fetch('http://127.0.0.1:3000/api/compartir_expediente', {
    //     method: 'POST',
    //     headers: {
    //         'Authorization': `Bearer ${token}`,
    //         'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify({
    //         prueba: 'probando ENDPOINT compartir archivo',
    //         expedienteId: idExp
    //     })
    // });
    // console.log(request);
}