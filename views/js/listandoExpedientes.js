//Imports
import { eliminarExpediente } from "./btnEliminarExpediente.js";
import { infoAdicionalExpediente } from "./btnInfoAdicional.js";
import { formUploadFiles } from "./formUpload/formUpload.js";
import { editExpediente } from "./editExpediente/formEditExpediente.js";
import { downloadFolder } from "./downloadFolder/dowloadFolderHandler.js";
import { shareFolder } from "./compartirFolder/formShareFolder.js";
import { checkBoxSwitch } from "./compartirFolder/checkBoxSwitch.js";

export async function cargarExpedientes(token) {
    //return console.log(token);
    //const res = await fetch(`http://127.0.0.1:3000/api/get_expedientes`, {
    const res = await fetch(`http://127.0.0.1:3000/api/get_expedientes`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (res.status === 400) alert('No tienes ningun expediente creado o asignado');

    const Expedientes = await res.json();

    var divLista = document.getElementById('divExpedientes');
    let lista = document.createElement('UL');
    divLista.append(lista);
    lista.id = 'listaExpedientes'
    lista.innerHTML = '';
    lista.style.display = 'block';
    //Validamos hay algun Expediente
    if (Expedientes.listaExpedientes.length === 0) {
        error('Lista de Expedientes Vacia');
        throw new Error('Lista de Expedientes Vacia');
    }
    //DIV Expediente
    Expedientes.listaExpedientes.forEach(expediente => {
        //return console.log(expediente);
        const divExpediente = document.createElement('DIV');
        const divExpedienteInfo = document.createElement('DIV');
        const divListaArchivos = document.createElement('DIV');
        //DIV info Expediente
        divExpedienteInfo.id = expediente.idExp;
        divExpedienteInfo.style.display = 'flex';
        divExpedienteInfo.style.color = 'white';
        divExpedienteInfo.style.padding = '2rem';
        divExpedienteInfo.style.maxWidth = 'auto';
        divExpedienteInfo.setAttribute('data-id', expediente._id);
        divExpedienteInfo.innerHTML = `   
                <p style="order 1;"><img src="/icons/toilet-paper_1038652.png" alt="Imagen Expediente" width="30" height="30"> ${expediente.idExp}</p>
                <p>Nombre Expediente: ${expediente.nombreExpediente}</p>
                <p>Tipo Expediente: ${expediente.tipoExpedientes}</p>
                <p>Descripcion Expediente: <span style="color: black; font-size: 1.5rem; font-style: bold" >${expediente.descripcionExpediente}</span></p>
                <label>Acciones: </label>
                <span style="display: block; backgroung-color='black'">
                <button title="Aagregar Informacion Adicional" id="btnInfoAdicional" data-id="${expediente._id}"data-idTipoExp="${expediente.tipoExpedienteId}"><img src="\\icons\\registry_3803936.png" alt="Informacion Adicional" width="25"/></button>
                <button title="Agrega Archivos" id="btnSubirArchivos" data-id="${expediente._id}"><img src="\\icons\\subirArchivoExpediente.png" alt="Subir Imagen" width="25"/></button>
                <button title="Editar Expediente" id="btnEditExpediente" data-id="${expediente._id}"data-idExp="${expediente.idExp}"><img src="\\icons\\editExpediente.png" alt="Descargar Imagen" width="20"/></button>
                <button title="Eliminar Expediente" id="btnEliminarExpediente" data-id="${expediente._id}"><img src="\\icons\\desactivarFolder.png" alt="Descargar Imagen" width="20"/></button>
                <button title="Descargar Expediente" id="btnDescargarExpediente" data-id="${expediente._id}"data-nameIdExpediente="${expediente.idExp}"> <img src="/icons/botonDescargarExpediente.png" alt="Descargar Imagen" width="20"/></button>
                <button title="Compartir Expediente" id="btnCompartirExpediente" data-id="${expediente._id}"data-nameIdExpediente="${expediente.idExp}"> <img src="/icons/cloud-share_3914607.svg" alt="Descargar Imagen" width="20"/></button>
                </span> 
                <span> <label id="switchBoxLabel"> <input id="switchBox" type="checkbox" name="expedienteCompartido" role="switch" value="${expediente._id}"/><span id="slider"></span></label></span>
                            `;

        //DIV Lista Archivo
        const listArchivos = document.createElement('UL');
        listArchivos.id = 'listArchivos';
        listArchivos.style.backgroundColor = '#FFB77D';
        listArchivos.style.padding = '0.3rem';
        listArchivos.style.listStyle = 'none';
        divListaArchivos.appendChild(listArchivos);
        //listArchivos.style.display = 'block';
        // let listArchivos = document.querySelector('#listArchivos');
        // console.log(listArchivos);
        enlistarArchivos(expediente, listArchivos);
        divExpediente.appendChild(divExpedienteInfo);
        divExpediente.appendChild(divListaArchivos);
        lista.appendChild(divExpediente);

    });
    //BOTONES dentro de la lista
    //ELIMINAR EXPEDIENTE
    const btnsEliminarExpediente = document.querySelectorAll('#btnEliminarExpediente');
    btnsEliminarExpediente.forEach(boton => eliminarExpediente(token, boton));
    //BOTON INFO ADICIONAL
    const btnsInfoAdicionalExpediente = document.querySelectorAll('#btnInfoAdicional');
    btnsInfoAdicionalExpediente.forEach(boton => infoAdicionalExpediente(token, boton));
    //BOTON SUBIR ARCHIVO
    const btnsSubirAchivo = document.querySelectorAll('#btnSubirArchivos');
    btnsSubirAchivo.forEach(boton => formUploadFiles(token, boton));
    //BOTON EDITAR EXPEDIENTE
    const btnsEditExpediente = document.querySelectorAll('#btnEditExpediente');
    btnsEditExpediente.forEach(boton => editExpediente(token, boton));
    //BOTON DESCARGAR EXPEDIENTE
    const btnsDescargarExpediente = document.querySelectorAll('#btnDescargarExpediente');
    btnsDescargarExpediente.forEach(boton => downloadFolder(token, boton));
    //BOTON COMPARTIR EXPEDIENTE
    const btnsCompartirExpediente = document.querySelectorAll('#btnCompartirExpediente');
    btnsCompartirExpediente.forEach(boton => shareFolder(boton));
    checkBoxSwitch(Expedientes);
}
///Event Listener
//     const listaExpedientes = document.getElementById('listaExpedientes');
//     listaExpedientes.addEventListener('click', (evento) => {
//         if (evento.target.tagName === "DIV") {
//             // Muestra el texto del elemento seleccionado
//             console.log("Seleccionaste:", evento.target.textContent);
//             evento.target.style.background = 'red';
//             let expedientId = evento.target.id;
//             var idExpedienteData = evento.target.getAttribute('data-id');
//             let inpuText = document.getElementById('idExp');
//             let idExpedienteInput = document.getElementById('idExpediente');
//             //return console.log(inpuText, idExpedienteInput, idExpedienteData);
//             //Insertamos los datos en los input del form
//             idExpedienteInput.value = idExpedienteData;
//             inpuText.value = expedientId;
//             //Buscamos en el array el expediente que se selecciono
//             //const expedienteEncontrado = Expedientes.listaExpedientes.find(expediente => expediente.idExp === expedientId);
//             //return console.log(expedienteEncontrado);
//             //cargarArchivos(expedientId);
//             //Agregamos los datos que se va a utilizar para descargar la carpeta
//             expedienteSeleccionado = { _id: idExpedienteData, idExp: expedientId };
//         }
//     });
// }

function enlistarArchivos(expediente, listArchivos) {
    expediente.archivos.forEach(file => {
        //console.log(file)
        const archivoDiv = document.createElement('LI');
        archivoDiv.innerHTML = `   
                <p><img src="\\icons\\chat-bubble_18411451.png" alt="Imagen Expediente" width="30" height="30"> ${file.nombreFormateado}</p>
                <p>Tamano de archivo: ${file.fileSize} bytes</p>
                <p>Descripcion Archivo:<span style="color: #DCD8D1; font-size: 0.5rem; font-style: bold" >${file.descripcionArchivo}</span></p>
                            `;
        archivoDiv.style.listStyle = 'none';
        archivoDiv.style.justifyContent = 'left';
        archivoDiv.style.backgroundColor = '#69327D';
        archivoDiv.style.display = 'flex';
        archivoDiv.style.margin = '1rem';
        archivoDiv.style.color = 'whiteSmoke';
        archivoDiv.style.gap = '50px';
        archivoDiv.style.alignItems = 'center';
        listArchivos.appendChild(archivoDiv);
    });
}

