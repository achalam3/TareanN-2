const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese las calificaciones separadas por coma: ");
let calificaciones = entrada.split(',').map(n => parseFloat(n.trim()));

let suma = 0;
let contador = 0;

for (let i = 0; i < calificaciones.length; i++) {
    if (calificaciones[i] >= 70) {
        suma += calificaciones[i];
        contador++;
    }
}

if (contador > 0) {
    let promedio = suma / contador;
    console.log("Promedio de calificaciones ≥ 70: " + promedio.toFixed(2));
} else {
    console.log("No hay calificaciones mayores o iguales a 70.");
}