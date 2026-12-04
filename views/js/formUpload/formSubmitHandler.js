//Submit Event Listener
import { cerrarModal } from "../btnCerrarModal.js";
export function btnSubmitHandler(token, form, divPadre, divMadre) {

    //const formUploadFile = document.querySelector(`#${formId}`);
    //return console.log(formUploadFile);
    form.addEventListener('submit', e => uploadFile(e, token, form, divPadre, divMadre));
}

async function uploadFile(e, token, form, divPadre, divMadre) {
    e.preventDefault();
    //console.log(form);
    console.log('Hey diste click en SUBMIT');
    const formData = new FormData(form);
    const datos = Object.fromEntries(formData.entries());
    //return console.log(datos);
    //Enviamos la peticion
    const request = await fetch('http://127.0.0.1:3000/api/upload_archivo', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: formData

    });
    const response = await request.json();
    if (request.ok || request.status === 200) {
        alert(response.message);
        cerrarModal(divPadre, divMadre);
    }
}