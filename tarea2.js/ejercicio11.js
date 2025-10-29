const prompt = require("prompt-sync")();

let n = parseInt(prompt("Ingrese la cantidad de calificaciones: "));
let suma = 0;
let contador = 0;

for (let i = 0; i < n; i++) {
    let nota = parseFloat(prompt("Ingrese la nota #" + (i + 1) + ": "));
    if (nota >= 70) {
        suma += nota;
        contador++;
    }
}

if (contador > 0) {
    let promedio = suma / contador;
    console.log("El promedio de las notas mayores o iguales a 70 es: " + promedio.toFixed(2));
} else {
    console.log("No hay notas mayores o iguales a 70.");
}