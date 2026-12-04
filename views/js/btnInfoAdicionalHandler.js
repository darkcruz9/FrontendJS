//Esta funcion se encarga de manejas el addEventListener del form
import { cerrarModal } from "./btnCerrarModal.js";
export function btnInfoHandler(token, form, id, divAppendModal, divModalPadre) {
    //return console.log(id);
    form.addEventListener('submit', e => ingresandoInfoAdicional(e, token, form, id, divAppendModal, divModalPadre));
}

async function ingresandoInfoAdicional(e, token, form, id, divAppendModal, divModalPadre) {
    e.preventDefault();
    console.log('Ingresando Informacion Adicional', id, token);
    const formData = new FormData(form);
    const datos = Object.fromEntries(formData.entries());
    const reqBody = { _id: id, infoAdicional: { ...datos } };
    //return console.log(reqBody);
    console.log('Insertando infoAdicional al expediente');
    try {
        const response = await fetch('http://127.0.0.1:3000/api/expedientesDinamicos/update-info', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(reqBody)
        });
        const result = await response.json();
        if (!response.ok) throw new Error('Informacion adicional no agregada');
        if (response.ok) {
            alert(result.message);
            //Cerrando el modal
            cerrarModal(divModalPadre, divAppendModal);
        }
    } catch (error) {
        console.error(error.message);
        console.error(error.stack);
        alert(error.message);
    }
}

