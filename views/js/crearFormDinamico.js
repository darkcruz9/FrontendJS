//Creando form dinamicos
import { btnMaster, btnMasterCerrar } from "./botonMaster.js";

export function formDinamico(formTipoExpediente, valoresInfoExpedientes) {

    if (!formTipoExpediente) alert('Tipo de expediente no valido');
    const formDinamico = document.createElement('FORM');
    formDinamico.id = 'formDinamico';

    //return console.log(valoresInfoExpedientes);
    const campos = formTipoExpediente.campos;

    // if (valoresInfoExpedientes.length > 0) {
    //     console.log('Array con elementos');
    //     const valoresInfo = valoresInfoExpedientes.expediente.infoAdicional;
    //     //return valoresInfo;
    // }

    //const idInput = document.createElement('INPUT');


    campos.forEach(campo => {
        //return console.log(campo);
        const divForm = document.createElement('DIV');
        const labelForm = document.createElement('LABEL');
        const inputForm = document.createElement('INPUT');

        labelForm.htmlFor = campo.etiqueta;
        labelForm.textContent = campo.nombre;
        inputForm.name = campo.nombre;
        inputForm.type = campo.tipo;
        inputForm.placeholder = campo.placeholder;
        divForm.appendChild(labelForm);
        divForm.appendChild(inputForm);
        formDinamico.appendChild(divForm);
    });
    //Sincronizamos los valores si existen
    if (valoresInfoExpedientes.length > 0) {
        let datosAComparar = mappingValues(valoresInfoExpedientes);
        //console.log(datosAComparar);
        const camposCreado = formDinamico.querySelectorAll('input');
        camposCreado.forEach(campocreado => datosAComparar.has(campocreado.name) ? campocreado.value = datosAComparar.get(campocreado.name) : campocreado.placeholder);
    }

    //BUTTON
    const btnInsertCampos = btnMaster('btnInsertCampos', 'Agregar Info Adicional');

    //BUTTON Cerrar
    const btnCerrarModal = btnMasterCerrar('btnCerrarModal');
    //RENDERIZAMOS
    //formDinamico.appendChild(idInput);
    formDinamico.appendChild(btnInsertCampos);
    formDinamico.appendChild(btnCerrarModal);

    return formDinamico;
}

function mappingValues(arrayData) {
    const map = new Map();

    if (Array.isArray(arrayData)) {
        console.log('Console from mappinValues', arrayData);
        arrayData.forEach(item => {
            if (item && item.nombre) map.set(item.nombre, item.valor);
        });
    } else if (arrayData && typeof arrayData === 'object') {
        Object.entries(arrayData).forEach(([k, v]) => map.set(k, v));
    }
    return map;
}