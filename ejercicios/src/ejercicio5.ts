/* Defina un enum llamado DiaSemana que contenga los días de la semana (Lunes, Martes,
Miércoles, Jueves, Viernes, Sábado, Domingo).

Posteriormente, cree una función llamada esFinDeSemana que reciba como parámetro un valor
del enum DiaSemana. La función debe devolver un valor booleano: true si el día corresponde a
Sábado o Domingo, y false para cualquier otro día. Utilice una sentencia switch para
implementar la lógica.

Requisitos:
-El enum debe representar todos los días de la semana.
-La lógica de la función debe implementarse obligatoriamente con una estructura switch.*/

enum DiaSemana {
    Lunes = "1",
    Martes = "2",
    Miércoles = "3",
    Jueves = "4",
    Viernes = "5",
    Sábado = "6",
    Domingo = "7"
}

function esFinDeSemana(dia: DiaSemana): boolean {
    switch (dia) {
        case DiaSemana.Sábado:
        case DiaSemana.Domingo:
            return true;
        default:
            return false;
    }
}

console.log("¿Lunes es fin de semana?");
console.log("R//", esFinDeSemana(DiaSemana.Lunes));
console.log("¿Sábado es fin de semana?"); 
console.log("R//", esFinDeSemana(DiaSemana.Sábado)); 
console.log("¿Domingo es fin de semana?");
console.log("R//", esFinDeSemana(DiaSemana.Domingo));