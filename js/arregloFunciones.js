








var continuar = true;
const arregloUsuarios = [];

function agregarUsuario(){
    const nombre = document.getElementById("nombreHTML").value;
    const matricula = document.getElementById("matriculaHTML").value;
    const contacto = document.getElementById("contactoHTML").value;
    const nuevoUsuario = {
        nombre:nombre,
        matricula:matricula,
        contacto:contacto
    }
    arregloUsuarios.push(nuevoUsuario);
}

function verUsuarios(){  
    var mensaje = "";
    arregloUsuarios.map(
        u => mensaje +=
         `<li>${u.nombre} - ${u.matricula} - ${u.contacto}</li>`
    );
    document.getElementById("listaUsuarios").innerHTML = mensaje
}

function validarUsuario(usuarioEncontrado){
    if (!usuarioEncontrado){
        alert("Usuario no encontrado")
    }else{
        alert("Usuario encontrado\n" + 
            `${usuarioEncontrado.nombre} - ${usuarioEncontrado.matricula} - ${usuarioEncontrado.contacto}`
        );
    }
}

function buscarNombre(nombre){
    const usuarioEncontrado = arregloUsuarios.find(
        usuario => usuario.nombre == nombre
    );
    validarUsuario(usuarioEncontrado);
}

function buscarMatricula(matricula){
    const usuarioEncontrado = arregloUsuarios.find(
        usuario => usuario.matricula == matricula
    );
    validarUsuario(usuarioEncontrado);
}

// while(continuar){
//     const opcion = parseInt(prompt(
//         "Ingresa una opcion:\n"+
//         "1) Agregar Usuario\n"+
//         "2) Mostrar Usuarios\n"+
//         "3) Buscar Usuario por nombre\n"+
//         "4) Buscar Usuario por matricula\n"+
//         "5) Salir"
//     ));
//     switch (opcion) {
//         case 1:
//             const nombre = prompt("Ingresa el nombre:");
//             const matricula = prompt("Ingresa la matricula:");
//             const contacto = prompt("Ingresa el contacto:");
//             agregarUsuario(nombre,matricula,contacto);
//             break;
//         case 5:
//             continuar = false;
//             break;
//         case 2:
//             verUsuarios();
//             break;
//         case 3:
//             var nombreU = prompt("Ingresa el nombre");
//             buscarNombre(nombreU);
//             break;
//         case 4:
//             var matriculaU = prompt("Ingresa la matricula");
//             buscarMatricula(matriculaU);
//             break;
//         default:
//             alert("Selecciona una opcion correcta");
//             break;
//     }
// }