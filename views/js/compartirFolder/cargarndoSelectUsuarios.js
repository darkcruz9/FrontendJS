//Agregamos las opciones multiples cargadas desde BD

export async function loadingOptionsUsers(token) {
    var select = document.createElement('SELECT');
    select.id = 'usuariosCompartidos';
    select.name = 'usuariosCompartidos';
    console.log('Cargando select usuarios');
    //Llamamos a la bd
    const request = await fetch('http://127.0.0.1:3000/private/usersList', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const response = await request.json();
    //return
    // console.log(response.Users);
    // response.Users.forEach(user => {
    //     var option = document.createElement('OPTION');
    //     option.value = user._id;
    //     option.textContent = user.nombres + ' ' + user.apellidos
    //     select.appendChild(option);
    // });
    response.Users.forEach(user => {
        var option = document.createElement('OPTION');
        console.log('Consoleando desde select', user.permisos);
        //Evaluamos si el usuario tiene permisos
        (Object.keys(user.permisos).length > 0) ? console.log('Tiene permisos') : console.log('No tiene permisos');
        //option.value = user._id;
        // option.textContent = user.nombres;
        // select.appendChild(option);
    });

    return select;
}
