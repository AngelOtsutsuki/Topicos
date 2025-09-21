/* Defina una interfaz llamada Usuario con las siguientes propiedades y tipos:
-nombre (string),
-edad (number), 
-email (string, opcional)*/

interface Usuario {
    nombre: string,
    edad: number,
    email?: string
}

/* A continuación, cree un objeto que cumpla con la estructura de la interfaz Usuario. Finalmente,
implemente una función llamada imprimirUsuario que reciba un objeto de tipo Usuario e imprima cada una 
de sus propiedades en la consola.
Requisitos:
-La propiedad email debe ser opcional.
-La función imprimirUsuario debe manejar correctamente la ausencia de la propiedad
email.*/

function imprimirUsuario(usuario: Usuario): void {
    console.log("Datos del Usuario:"),
    console.log(`Nombre: ${usuario.nombre}`),
    console.log(`Edad: ${usuario.edad}`)
    if (usuario.email) {
        console.log(`Email: ${usuario.email}`)
    }
}

const angel: Usuario = {
    nombre: "Angel",
    edad: 22
}

const juan: Usuario = {
    nombre: "Juan",
    edad: 21,
    email: "jjchavez@gmail.com"
}

imprimirUsuario(angel);
console.log("");
imprimirUsuario(juan);