//Boton Eliminar WorkFlow

export function eliminarExpediente(token, boton) {
    //return console.log(token, boton);
    let id = boton.getAttribute('data-id');
    //console.log(id);
    boton.addEventListener('click', (e) => eliminarExpedienteAction(e, id, token));
}

async function eliminarExpedienteAction(e, id, token) {
    e.preventDefault();
    let expedienteId = id;

    let res = prompt(`Deseas eliminar el Expediente #${expedienteId}?, responde si o yes`);

    try {
        if (res === null) throw new Error('Expediente no Eliminado');
        if (res.toLocaleLowerCase() === 'si' || res.toLocaleLowerCase() === 'yes') {
            //Eliminamos el expediente
            var request = await fetch('http://127.0.0.1:3000/api/wipe_expediente', {
                method: 'POST',
                headers: {
                    'authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ _id: expedienteId })
            });
            if (!request.ok || request.status === 404 || res === null) {
                alert('Expediente aun con Vida');
            }
            let response = await request.json();
            alert(response.message);
            console.log(response.message);
        } else {
            alert('Expediente aun con Vida');
        }


    } catch (error) {
        console.error(error.message);
        alert('Expediente aun con Vida');
    }

}