/* Cree una función que reciba un nombre y un número de veces, y devuelva un array con el nombre
repetido.

Requisitos:
-La función debe recibir los parametros tipados como string y number para las respectivas
propeidades*/

function repetirNombre(nombre: string, veces: number): string[] {
  return Array(veces).fill(nombre);
}

console.log(repetirNombre("Joaquin", 3));
