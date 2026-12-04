import { btnMaster, btnMasterCerrar } from "./botonMaster.js";

//Creando ventana MODAL todo la pantalla
export function creandoModal(formNuevoExpediente, title) {
    const divModalPadre = document.createElement('DIV');
    const divModal = document.createElement('DIV');
    const titleModal = document.createElement('H1');
    const contenidoModal = document.createElement('DIV');
    const btnCerrarModal = document.createElement('BUTTON');
    //console.log(formNuevoExpediente);

    function crearModal() {
        titleModal.textContent = `${title}`;

        //ventana Modal Style
        divModalPadre.style.display = 'none';
        divModalPadre.style.position = 'fixed';
        divModalPadre.style.top = '0';
        divModalPadre.style.left = '0';
        divModalPadre.style.width = '100vw';
        divModalPadre.style.height = '100vh';
        divModalPadre.style.backgroundColor = 'rgba(0,0,0,0.8)';
        divModalPadre.style.justifyContent = 'center';
        divModalPadre.style.alignItems = 'center';
        divModalPadre.style.zIndex = '1000';
        divModalPadre.id = 'modalPadre';

        //Ventana Modal Interna
        divModal.style.backgroundColor = 'white';
        divModal.style.width = 'auto';
        divModal.style.height = 'auto';
        divModal.style.padding = '2rem';
        divModal.style.boxSizing = 'border-box';
        divModal.style.display = 'flex';
        divModal.style.flexDirection = 'column';
        divModal.style.justifyContent = 'center';
        divModal.style.alignItems = 'center';
        divModal.style.position = 'relative';
        //Insertamos
        divModal.appendChild(titleModal);
        divModal.appendChild(formNuevoExpediente);
        divModalPadre.appendChild(divModal);
        //Creamos el formulario
        //divModal.appendChild(formCrearExpediente);
        //return console.log(divModalPadre);
        return divModalPadre;
    }
    return crearModal();
}

export function creandoModalFooter(totalSeleccionados) {
    const divFooter = document.createElement('DIV');
    const divmodalContent = document.createElement('DIV');
    const p = document.createElement('P');
    const divmodalActions = document.createElement('DIV');
    const btnAceptar = btnMaster('aceptarCompartir', 'Compartir Expediente');
    btnAceptar.type = 'button';//Formateamo el type
    const btnCerrar = btnMasterCerrar('btnCerrarModalFooter');

    //FooterModal
    divFooter.id = 'divModalFooter';
    divFooter.style.position = 'fixed';
    divFooter.style.bottom = '0';
    divFooter.style.left = '0';
    divFooter.style.width = '100%';
    divFooter.style.backgroundColor = '#2c3e50';
    divFooter.style.color = '#ffffff';
    divFooter.style.boxShadow = '0 -4px 10px rgba(0,0,0,0.15)';
    divFooter.style.transform = 'translateY(0%)';//Lo desplaza hasta abajo
    divFooter.style.transition = 'transform 0.3s ease-in-out';
    divFooter.style.zIndex = '1000';
    divFooter.style.padding = '15px 20px';
    divFooter.style.boxSizing = 'border-box';

    //ModelContent
    divmodalContent.id = 'divModalContent';
    divmodalContent.style.maxWidth = '1200px';
    divmodalContent.style.margin = '0 auto';
    divmodalContent.style.display = 'flex';
    divmodalContent.style.justifyContent = 'space-between';
    divmodalContent.style.alignItems = 'center';
    divmodalContent.style.flexWrap = 'wrap';
    divmodalContent.style.gap = '15px';
    //Content
    p.id = 'shareFolder';
    p.textContent = `Quieres compartir los archivos ${totalSeleccionados}`;
    p.style.margin = '0';
    p.style.fontFamily = 'sans-serif';
    p.style.fontSize = '14px';
    //ModelActions
    divmodalActions.id = 'divModalActions';
    divmodalActions.style.display = 'flex';
    divmodalActions.style.gap = '10px';

    //Inyeccion
    divmodalContent.appendChild(p);
    divmodalActions.appendChild(btnAceptar);
    divmodalActions.appendChild(btnCerrar);
    divmodalContent.appendChild(divmodalActions);
    divFooter.appendChild(divmodalContent);


    // console.log(divFooter);
    return divFooter;
}