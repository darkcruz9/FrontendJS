//SELECT tipo Expediente
const selectTypExpedient = document.createElement('SELECT');
selectTypExpedient.id = 'tipoExpedienteId';
selectTypExpedient.name = 'tipoExpedienteId';
//selectTypExpedient = document.getElementById('tipoExpedienteId');
//var formCrearExpediente = document.getElementById('crearExpediente');

export async function cargandoSelect(token) {
    console.log('Cargando Selector');
    try {
        let tipos = await fetch(`http://127.0.0.1:3000/api/tiposexpedientes`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!tipos.ok) {
            console.log("Error", tipos.status);
            alert('No se cargaron bien los elementos del selector');
            return;
        }
        var datos = await tipos.json();

        datos.listaExpedientes.forEach(tipo => {
            const option = document.createElement('OPTION');
            option.value = tipo._id;
            option.textContent = tipo.nombrExpediente;
            selectTypExpedient.appendChild(option);
        });
        return selectTypExpedient;
    } catch (error) {
        console.error(error.message);
        return;
    }
}

//cargandoSelect();

// selectTypExpedient.addEventListener('change', async (e, token) => {
//     e.preventDefault();
//     //console.log(e.target.value);
//     // formCrearExpediente.innerHTML = '';
//     let idExpedienteSelect = e.target.value;
//     //console.log(idExpedienteSelect);
//     let formExpediente = await fetch('http://127.0.0.1:3000/api/archivos/formularioExpediente', {
//         method: 'POST',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ _id: e.target.value })
//     })

//     var form = await formExpediente.json();
//     return console.log(form);
// if (form.Formulario.nombreFormulario === 'Expediente Empleado') {
//     var campo = form.Formulario.campos;
//     //return console.log(form);
//     //Input Nombre Expediente
//     var divFormElement = document.createElement('DIV');
//     let labelNombreExpediente = document.createElement('LABEL');
//     const inputNombreExpediente = document.createElement('INPUT');
//     labelNombreExpediente.for = campo.nombreExpediente.label.for;
//     labelNombreExpediente.textContent = campo.nombreExpediente.label.value;
//     inputNombreExpediente.id = campo.nombreExpediente.input.id;
//     inputNombreExpediente.type = campo.nombreExpediente.input.type;
//     inputNombreExpediente.name = campo.nombreExpediente.input.name;
//     //Input NombreUsuario
//     var divFormElemen1 = document.createElement('DIV');
//     let labelNombreUsuario = document.createElement('LABEL');
//     const inputNombreUsuario = document.createElement('INPUT');
//     labelNombreUsuario.for = campo.nombreEmpleado.label.for;
//     labelNombreUsuario.textContent = campo.nombreEmpleado.label.value;
//     inputNombreUsuario.id = campo.nombreEmpleado.input.id;
//     inputNombreUsuario.type = campo.nombreEmpleado.input.type;
//     inputNombreUsuario.name = campo.nombreEmpleado.input.name;
//     //Input EmailUsuario
//     var divFormElemen2 = document.createElement('DIV');
//     let labelEmailUsuario = document.createElement('LABEL');
//     const inputEmailUsuario = document.createElement('INPUT');
//     labelEmailUsuario.for = campo.emailUsuario.label.for;
//     labelEmailUsuario.textContent = campo.emailUsuario.label.value;
//     inputEmailUsuario.id = campo.emailUsuario.input.id;
//     inputEmailUsuario.type = campo.emailUsuario.input.type;
//     inputEmailUsuario.name = campo.emailUsuario.input.name;
//     //Input descripcion Expediente
//     var divFormElement3 = document.createElement('DIV');
//     let labelDescripcionExpediente = document.createElement('LABEL');
//     const inputDescriptionExpediente = document.createElement('INPUT');
//     labelDescripcionExpediente.for = campo.descripcionExpediente.label.for;
//     labelDescripcionExpediente.textContent = campo.descripcionExpediente.label.value;
//     inputDescriptionExpediente.id = campo.descripcionExpediente.input.id;
//     inputDescriptionExpediente.type = campo.descripcionExpediente.input.type;
//     inputDescriptionExpediente.name = campo.descripcionExpediente.input.name;
//     //Sumit Button
//     var btnSubmit = document.createElement('BUTTON');
//     btnSubmit.type = campo.btnSubmit.button.type;
//     btnSubmit.id = campo.btnSubmit.button.id;
//     btnSubmit.textContent = campo.btnSubmit.button.textContent;
//     btnSubmit.style.color = campo.btnSubmit.button.style.color;
//     btnSubmit.style.backgroundColor = campo.btnSubmit.button.style.backgroundColor;
//     //Identificador
//     let idExpediente = document.createElement('INPUT');
//     idExpediente.id = 'idExpediente';
//     idExpediente.type = 'text';
//     idExpediente.name = 'idExpediente';
//     idExpediente.value = idExpedienteSelect;
//     idExpediente.hidden = true
//     //DIVs
//     divFormElemen1.appendChild(labelNombreUsuario);
//     divFormElemen1.appendChild(inputNombreUsuario);
//     divFormElement.appendChild(labelNombreExpediente);
//     divFormElement.appendChild(inputNombreExpediente);
//     divFormElemen2.appendChild(labelEmailUsuario);
//     divFormElemen2.appendChild(inputEmailUsuario);
//     divFormElement3.appendChild(labelDescripcionExpediente);
//     divFormElement3.appendChild(inputDescriptionExpediente);
//     //FORM
//     formCrearExpediente.appendChild(divFormElement);
//     formCrearExpediente.appendChild(divFormElemen1);
//     formCrearExpediente.appendChild(divFormElemen2);
//     formCrearExpediente.appendChild(divFormElement3);
//     formCrearExpediente.appendChild(btnSubmit);
//     formCrearExpediente.appendChild(idExpediente);
// } else if (form.Formulario.nombreFormulario === 'Contrato Servicio') {
//     var campo = form.Formulario.campos;
//     //Input Nombre Expediente
//     var divFormElement = document.createElement('DIV');
//     let labelNombreExpediente = document.createElement('LABEL');
//     const inputNombreExpediente = document.createElement('INPUT');
//     labelNombreExpediente.for = campo.nombreExpediente.label.for;
//     labelNombreExpediente.textContent = campo.nombreExpediente.label.value;
//     inputNombreExpediente.id = campo.nombreExpediente.input.id;
//     inputNombreExpediente.type = campo.nombreExpediente.input.type;
//     inputNombreExpediente.name = campo.nombreExpediente.input.name;
//     //Input descripcion Expediente
//     var divFormElement3 = document.createElement('DIV');
//     let labelDescripcionExpediente = document.createElement('LABEL');
//     const inputDescriptionExpediente = document.createElement('INPUT');
//     labelDescripcionExpediente.for = campo.descripcionExpediente.label.for;
//     labelDescripcionExpediente.textContent = campo.descripcionExpediente.label.value;
//     inputDescriptionExpediente.id = campo.descripcionExpediente.input.id;
//     inputDescriptionExpediente.type = campo.descripcionExpediente.input.type;
//     inputDescriptionExpediente.name = campo.descripcionExpediente.input.name;
//     //Sumit Button
//     var btnSubmit = document.createElement('BUTTON');
//     btnSubmit.type = campo.btnSubmit.button.type;
//     btnSubmit.id = campo.btnSubmit.button.id;
//     btnSubmit.textContent = campo.btnSubmit.button.textContent;
//     btnSubmit.style.color = campo.btnSubmit.button.style.color;
//     btnSubmit.style.backgroundColor = campo.btnSubmit.button.style.backgroundColor;
//     //Identificador
//     let idExpediente = document.createElement('INPUT');
//     idExpediente.id = 'idExpediente';
//     idExpediente.type = 'text';
//     idExpediente.name = 'idExpediente';
//     idExpediente.value = idExpedienteSelect;
//     idExpediente.hidden = true
//     //DIVs
//     divFormElement.appendChild(labelNombreExpediente);
//     divFormElement.appendChild(inputNombreExpediente);
//     divFormElement3.appendChild(labelDescripcionExpediente);
//     divFormElement3.appendChild(inputDescriptionExpediente);
//     //FORM
//     formCrearExpediente.appendChild(divFormElement);
//     formCrearExpediente.appendChild(divFormElement3);
//     formCrearExpediente.appendChild(btnSubmit);
//     formCrearExpediente.appendChild(idExpediente);
// }


//});
