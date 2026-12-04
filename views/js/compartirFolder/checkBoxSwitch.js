//Input Checkbox type Switch
import { abrirModal, cerrarModalListener } from "../btnCerrarModal.js";
import { creandoModalFooter } from "../ventanaModal.js";
import { shareFolder } from "./formShareFolder.js";

export function checkBoxSwitch(expedientes) {
    let selected = [];
    let checkedos = [];
    console.log('Probando Checkbox stilos');
    const labelCheckBox = document.querySelectorAll('#switchBox');
    console.log('Debugueando Checkbox stilos');
    labelCheckBox.forEach(check => check.addEventListener('change', e => expedienteCompartir(e, selected, check, checkedos, expedientes)));
};

function expedienteCompartir(e, selected, check, checkedos, expedientes) {
    e.preventDefault();
    checkedos.push(check);
    //console.log('Eligiste Este expediente');
    const target = e.target;
    selected.push(target.value);
    
    var totalSelecionados = selected.length;
    console.log('Eligiste Este expediente', totalSelecionados);
    const padre = creandoModalFooter(totalSelecionados);
    const html = abrirModal(padre);
    const btnsCompartir = document.querySelectorAll('#aceptarCompartir');
    btnsCompartir.forEach(boton => shareFolder(boton, selected, expedientes));

    //Cerrar ModalFooter
    const btnCerrar = document.querySelectorAll('#btnCerrarModalFooter');
    //Evento
    btnCerrar.forEach(cerrar => {
        cerrar.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Debugueando evento click');
            cerrarModalListener(e, padre, html);
            checkedos.forEach(elemento => {
                console.log(elemento);
                elemento.checked = false;
            });
            //Limpiamos los arrays
            checkedos.length = 0;
            selected.length = 0;
        });
    });
}
