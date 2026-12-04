//Editar Handler

import { cerrarModal } from "../btnCerrarModal.js";

export function btnEditarHandler(token, form, divPadre) {
    form.addEventListener('submit', e => editarExpediente(e, token, form, divPadre));
}

const editarExpediente = async (e, token, editForm, divPadre) => {
    e.preventDefault();
    console.log('Dando click actualizar expediente');
    //console.log(editForm);
    const formData = new FormData(editForm);
    const datos = Object.fromEntries(formData.entries());
    console.log(datos);
    const request = await fetch('http://127.0.0.1:3000/api/put_expediente', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    });

    const response = await request.json();
    if (request.ok) {
        alert(response.message);
        cerrarModal(divPadre);
    }
}