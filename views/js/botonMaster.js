//GENERAMOS EL BOTON MASTER
export function btnMaster(idBoton, textContent) {
    const boton = document.createElement('BUTTON');

    boton.id = `${idBoton}`;
    boton.type = 'submit';
    boton.style.color = 'antiquewhite';
    boton.style.padding = '0.5rem';
    boton.style.borderColor = 'blue';
    boton.style.borderStyle = 'solid';
    boton.style.borderWidth = '5px';
    boton.textContent = `${textContent}`;
    boton.style.backgroundColor = 'black';
    boton.style.margin = '0.5rem';
    return boton;
}

export function btnMasterCerrar(idBoton) {
    const boton = document.createElement('BUTTON');
    boton.id = `${idBoton}`;
    boton.type = 'button';
    boton.style.color = 'antiquewhite';
    boton.style.padding = '0.5rem';
    boton.style.borderColor = 'blue';
    boton.style.borderStyle = 'solid';
    boton.style.borderWidth = '5px';
    boton.textContent = 'Cerrar Modal';
    boton.style.backgroundColor = 'black';
    return boton;
}