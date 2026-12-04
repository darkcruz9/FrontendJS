//BOTON INFO ADICIONAL
import { creandoModal } from "./ventanaModal.js";
import { formDinamico } from "./crearFormDinamico.js";
import { btnInfoHandler } from "./btnInfoAdicionalHandler.js";
import { abrirModal, cerrarModalListener } from "./btnCerrarModal.js";

export function infoAdicionalExpediente(token, boton) {
    let id = boton.getAttribute('data-IdTipoExp');
    let idExp = boton.getAttribute('data-id');
    boton.addEventListener('click', cargarInfoAdicional);

    async function cargarInfoAdicional(e) {
        e.preventDefault();
        const divAppendModal = document.querySelector('#ventanaModal');
        const title = 'Informacion Adicional';
        let valoresInfoAdicional = [];
        const request = await fetch(`http://127.0.0.1:3000/api/expedientesDinamicos/form/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const response = await request.json();
        //Expediente Info
        const requestInfoAdicionalValor = await fetch(`http://127.0.0.1:3000/api/expediente/idInfoAdicional`, {
            method: 'POST', headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ _id: idExp })
        });

        const responseExpedientes = await requestInfoAdicionalValor.json();
        // return console.log(requestInfoAdicionalValor);
        if (!requestInfoAdicionalValor.ok || responseExpedientes.errorCode === 'EXPEDIENTE_NOT_FOUND' || requestInfoAdicionalValor.status === 404) {
            alert('Expediente sin informacion adicional');
            //Creamos el Formulario
            const formularioDinamico = formDinamico(response, valoresInfoAdicional);
            // console.log(formularioDinamico);
            //Creando formulario dinamico si existe la coincidencia
            const divModalPadre = creandoModal(formularioDinamico, title);
            //Abrimos el modal
            abrirModal(divModalPadre, divAppendModal);
            //console.log(btnCerrarModal);
            divAppendModal.appendChild(divModalPadre);
            btnInfoHandler(token, formularioDinamico, idExp);
            //Cerramos el modal
            const btnCerrarModal = document.querySelector('#btnCerrarModal');
            btnCerrarModal.addEventListener('click', e => cerrarModalListener(e, divModalPadre, divAppendModal));

        } else {

            if (responseExpedientes.expediente.infoAdicional) {
                valoresInfoAdicional = responseExpedientes.expediente.infoAdicional
            } else {
                valoresInfoAdicional = [];
            }

            //Sincronizamos si los valores adicionales existen
            const formularioDinamico = formDinamico(response, valoresInfoAdicional);
            // console.log(formularioDinamico);
            //Creamos el Formulario Dinamico
            const divModalPadre = creandoModal(formularioDinamico, title);
            //Abrimos el modal
            // console.log(divModalPadre);
            abrirModal(divModalPadre, divAppendModal);
            divAppendModal.appendChild(divModalPadre);
            //Controlamos el Evento
            btnInfoHandler(token, formularioDinamico, idExp, divAppendModal, divModalPadre);
            //Cerramos el Modal
            const btnCerrarModal = document.querySelector('#btnCerrarModal');
            btnCerrarModal.addEventListener('click', e => cerrarModalListener(e, divModalPadre, divAppendModal));
        }

    }
}