/* 1. Cree un enum llamado EstadoProducto que represente los posibles estados de un producto: 
Disponible, Agotado, Descontinuado.*/

enum EstadoProducto {
    Disponible = "1",
    Agotado = "2",
    Descontinuado = "3"
}

/* 2. Defina un tipo de unión ( union type ) llamado IDProducto que pueda ser de tipo string o number.*/

type IDProducto = string | number

/* 3. Cree una interfaz llamada Producto con las siguientes propiedades:
- id: de tipo IDProducto
- nombre: de tipo string
- precio: de tipo number
- estado: de tipo EstadoProducto
- descripcion? : una propiedad opcional de tipo string.*/

interface Producto {
    id: IDProducto,
    nombre: string,
    precio: number,
    estado: EstadoProducto,
    descripcion?: string
}

/*  4. Implemente una función llamada mostrarDetallesProducto que reciba un objeto de tipo Producto
y lo imprima en la consola de forma clara y legible.*/

function mostrarDetallesProducto(producto: Producto): void {
    console.log("Detalles del Producto:"),
    console.log(`ID: ${producto.id}`),
    console.log(`Nombre: ${producto.nombre}`),
    console.log(`Precio: $${producto.precio.toFixed(2)}`),
    console.log(`Estado: ${producto.estado}`)
    if (producto.descripcion) {
        console.log(`Descripción: ${producto.descripcion}`)
    }
}

/* 5. Cree dos objetos de tipo Producto, uno con un id numérico y otro con un id de tipo string.
Asegúrese de que uno de ellos tenga la descripción opcional. Invoque la función mostrarDetallesProducto 
para cada uno.*/

const producto1: Producto = {
    id: 101,
    nombre: "Laptop",
    precio: 15000.00,
    estado: EstadoProducto.Disponible,
    descripcion: "Laptop de alta gama"
}

const producto2: Producto = {
    id: "A202",
    nombre: "Teléfono",
    precio: 8000.00,
    estado: EstadoProducto.Agotado
}

mostrarDetallesProducto(producto1);
console.log('');
mostrarDetallesProducto(producto2);