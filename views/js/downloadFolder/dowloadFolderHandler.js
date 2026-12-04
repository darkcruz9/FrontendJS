//Download Folder

export function downloadFolder(token, boton) {
    const id = boton.getAttribute('data-id');
    const idTag = boton.getAttribute('data-nameIdExpediente');
    boton.addEventListener('click', e => descargandoFolder(e, token, id, idTag));
}

const descargandoFolder = async (e, token, id, idTag) => {
    e.preventDefault();
    console.log(`Descargando Expediente ${idTag}`);
    //Enviamos la peticion
    const request = await fetch('http://127.0.0.1:3000/api/archivos/download_folder', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ _id: id })
    });

    const response = await request.blob();
    const folder = URL.createObjectURL(response);
    var a = document.createElement('A');
    a.href = folder;
    a.download = `${idTag}.rar`;
    document.body.appendChild(a);
    a.click();
    // Limpiamos el DOM y la Memoria
    a.remove();
    window.URL.revokeObjectURL(folder);
}