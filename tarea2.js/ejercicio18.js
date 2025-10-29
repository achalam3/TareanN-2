const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese las edades separadas por coma: ");
let edades = entrada.split(',').map(e => parseInt(e.trim()));

let sumaMayores = 0, sumaMenores = 0;
let countMayores = 0, countMenores = 0;

for (let i = 0; i < edades.length; i++) {
    if (edades[i] >= 18) {
        sumaMayores += edades[i];
        countMayores++;
    } else {
        sumaMenores += edades[i];
        countMenores++;
    }
}

if (countMayores > 0) {
    let promedioMayores = sumaMayores / countMayores;
    console.log("Promedio de mayores de edad: " + promedioMayores.toFixed(2));
} else {
    console.log("No hay mayores de edad.");
}

if (countMenores > 0) {
    let promedioMenores = sumaMenores / countMenores;
    console.log("Promedio de menores de edad: " + promedioMenores.toFixed(2));
} else {
    console.log("No hay menores de edad.");
}