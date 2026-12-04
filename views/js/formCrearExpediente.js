import { btnMaster, btnMasterCerrar } from "./botonMaster.js";

//Creamos un Expediente
export function creandoExpedienteForm(selectTypExpedient, nombreButton) {
    //return console.log(selectTypExpedient);
    //Creamos los elementos
    const formNuevoExpediente = document.createElement('FORM');
    const labelNombreExpediente = document.createElement('LABEL');
    const inputNombreExpediente = document.createElement('INPUT');
    const labelDescricionExpediente = document.createElement('LABEL');
    const inputDescripcionExpediente = document.createElement('INPUT');
    const labelSelectInput = document.createElement('LABEL');
    const btnSubmitModal = btnMaster('btnCrearExpediente', nombreButton);
    const btnCerrarModal = btnMasterCerrar('btnCerrarModalCrearExpediente');
    //Stylos del Formulario
    formNuevoExpediente.id = 'formCrearExpedienteModal';
    formNuevoExpediente.style.boxSizing = 'border-box';
    formNuevoExpediente.style.display = 'flex';
    formNuevoExpediente.style.flexDirection = 'column';
    formNuevoExpediente.style.justifyContent = 'center';
    formNuevoExpediente.style.alignItems = 'center';

    //creamos el Form
    //LABELS
    labelNombreExpediente.textContent = 'Nombre Expediente:';
    labelNombreExpediente.htmlFor = 'nombreExpediente';
    labelSelectInput.textContent = 'Tipo de Expediente';
    labelSelectInput.htmlFor = 'tipoExpedienteId';
    labelDescricionExpediente.textContent = 'Descripcion Expediente:';
    labelDescricionExpediente.htmlFor = 'descripcionExpediente';
    //InputS
    inputNombreExpediente.type = 'text';
    inputNombreExpediente.id = 'nombreExpediente';
    inputNombreExpediente.name = 'nombreExpediente';
    inputDescripcionExpediente.type = 'text';
    inputDescripcionExpediente.id = 'descripcionExpediente';
    inputDescripcionExpediente.name = 'descripcionExpediente';

    //BUTTON
    // btnSubmitModal.id = 'btnSubmitModal';
    // btnSubmitModal.type = 'submit';
    // btnSubmitModal.style.color = 'antiquewhite';
    // btnSubmitModal.style.padding = '0.5rem';
    // btnSubmitModal.style.borderColor = 'blue';
    // btnSubmitModal.style.borderStyle = 'solid';
    // btnSubmitModal.style.borderWidth = '5px';
    // btnSubmitModal.textContent = 'Crear Expediente';
    // btnSubmitModal.style.backgroundColor = 'black';
    //BUTTON CERAR Modal
    //BUTTON Cerrar

    // btnCerrarModal.id = 'btnCerrarModal';
    // btnCerrarModal.type = 'button';
    // btnCerrarModal.style.color = 'antiquewhite';
    // btnCerrarModal.style.padding = '0.5rem';
    // btnCerrarModal.style.borderColor = 'blue';
    // btnCerrarModal.style.borderStyle = 'solid';
    // btnCerrarModal.style.borderWidth = '5px';
    // btnCerrarModal.textContent = 'Cerrar Modal';
    // btnCerrarModal.style.backgroundColor = 'black';
    //INSERT
    formNuevoExpediente.appendChild(labelNombreExpediente);
    formNuevoExpediente.appendChild(inputNombreExpediente);
    formNuevoExpediente.appendChild(labelDescricionExpediente);
    formNuevoExpediente.appendChild(inputDescripcionExpediente);
    formNuevoExpediente.appendChild(labelSelectInput);
    formNuevoExpediente.appendChild(selectTypExpedient);
    formNuevoExpediente.appendChild(btnSubmitModal);
    formNuevoExpediente.appendChild(btnCerrarModal);
    //console.log(formNuevoExpediente);
    return formNuevoExpediente;
}

export function editandoExpedienteForm(selectTypExpedient, nombreButton, id) {
    // console.log(selectTypExpedient);
    //Creamos los elementos
    const inputId = document.createElement('INPUT');
    inputId.type = 'hidden';
    inputId.value = `${id}`;
    inputId.name = '_id';
    inputId.id = '_id';

    const formNuevoExpediente = document.createElement('FORM');
    const labelNombreExpediente = document.createElement('LABEL');
    const inputNombreExpediente = document.createElement('INPUT');
    const labelDescricionExpediente = document.createElement('LABEL');
    const inputDescripcionExpediente = document.createElement('INPUT');
    const labelSelectInput = document.createElement('LABEL');
    const btnSubmitModal = btnMaster('btnCrearExpediente', nombreButton);
    const btnCerrarModal = btnMasterCerrar('btnCerrarModalCrearExpediente');
    //Stylos del Formulario
    formNuevoExpediente.id = 'formCrearExpedienteModal';
    formNuevoExpediente.style.boxSizing = 'border-box';
    formNuevoExpediente.style.display = 'flex';
    formNuevoExpediente.style.flexDirection = 'column';
    formNuevoExpediente.style.justifyContent = 'center';
    formNuevoExpediente.style.alignItems = 'center';

    //creamos el Form
    //LABELS
    labelNombreExpediente.textContent = 'Nombre Expediente:';
    labelNombreExpediente.htmlFor = 'nombreExpediente';
    labelSelectInput.textContent = 'Tipo de Expediente';
    labelSelectInput.htmlFor = 'tipoExpedienteId';
    labelDescricionExpediente.textContent = 'Descripcion Expediente:';
    labelDescricionExpediente.htmlFor = 'descripcionExpediente';
    //InputS
    inputNombreExpediente.type = 'text';
    inputNombreExpediente.id = 'nombreExpediente';
    inputNombreExpediente.name = 'nombreExpediente';
    inputDescripcionExpediente.type = 'text';
    inputDescripcionExpediente.id = 'descripcionExpediente';
    inputDescripcionExpediente.name = 'descripcionExpediente';

    //BUTTON
    // btnSubmitModal.id = 'btnSubmitModal';
    // btnSubmitModal.type = 'submit';
    // btnSubmitModal.style.color = 'antiquewhite';
    // btnSubmitModal.style.padding = '0.5rem';
    // btnSubmitModal.style.borderColor = 'blue';
    // btnSubmitModal.style.borderStyle = 'solid';
    // btnSubmitModal.style.borderWidth = '5px';
    // btnSubmitModal.textContent = 'Crear Expediente';
    // btnSubmitModal.style.backgroundColor = 'black';
    //BUTTON CERAR Modal
    //BUTTON Cerrar

    // btnCerrarModal.id = 'btnCerrarModal';
    // btnCerrarModal.type = 'button';
    // btnCerrarModal.style.color = 'antiquewhite';
    // btnCerrarModal.style.padding = '0.5rem';
    // btnCerrarModal.style.borderColor = 'blue';
    // btnCerrarModal.style.borderStyle = 'solid';
    // btnCerrarModal.style.borderWidth = '5px';
    // btnCerrarModal.textContent = 'Cerrar Modal';
    // btnCerrarModal.style.backgroundColor = 'black';
    //INSERT
    formNuevoExpediente.appendChild(labelNombreExpediente);
    formNuevoExpediente.appendChild(inputNombreExpediente);
    formNuevoExpediente.appendChild(inputId);
    formNuevoExpediente.appendChild(labelDescricionExpediente);
    formNuevoExpediente.appendChild(inputDescripcionExpediente);
    formNuevoExpediente.appendChild(labelSelectInput);
    formNuevoExpediente.appendChild(selectTypExpedient);
    formNuevoExpediente.appendChild(btnSubmitModal);
    formNuevoExpediente.appendChild(btnCerrarModal);
    //console.log(formNuevoExpediente);
    return formNuevoExpediente;
}