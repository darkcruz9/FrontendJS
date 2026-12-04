//Boton Cerrar Modal
// export function cerrarModal(modalPadre, modalDivHTML) {
//     const btnCerrarModal = document.querySelector('#btnCerrarModal');
//     btnCerrarModal.addEventListener('click', e => cerrarDivModal(modalPadre, modalDivHTML));
// }

export function cerrarModalListener(e, padre, html) {
    e.preventDefault();
    // console.log('Desde BTN CERRAR MODAL');
    //console.log(padre, html);

    if (padre === null || padre === 'undefiend') {
        while (html.firstChild) {
            html.removeChild(html.firstChild);
        }
    } else {
        while (padre.firstChild) {
            padre.removeChild(padre.firstChild);
        }
        while (html.firstChild) {
            html.removeChild(html.firstChild);
        }
    }

    // while (html.firstChild) {
    //     html.removeChild(html.firstChild);
    // }
}
export function cerrarModal(padre) {
    const html = document.querySelector('#ventanaModal');
    // console.log('Desde BTN CERRAR MODAL');
    //console.log(padre, html);

    if (padre === null || padre === 'undefiend') {
        while (html.firstChild) {
            html.removeChild(html.firstChild);
        }
    } else {
        while (padre.firstChild) {
            padre.removeChild(padre.firstChild);
        }
        while (html.firstChild) {
            html.removeChild(html.firstChild);
        }
    }

    // while (html.firstChild) {
    //     html.removeChild(html.firstChild);
    // }
}

export function abrirModal(padre) {
    const html = document.querySelector('#ventanaModal');
    //console.log(html);
    //abrimos modal
    if (padre.style.display === 'none') {
        padre.style.display = 'flex';
    }
    if (html.style.display === 'none') {
        html.style.display = 'flex';
    }

    html.appendChild(padre);
    return html;
}