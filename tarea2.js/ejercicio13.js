const prompt = require("prompt-sync")();

let n = parseInt(prompt("Ingrese número de personas: "));
let sumaMayores = 0, sumaMenores = 0;
let countMayores = 0, countMenores = 0;

for (let i = 0; i < n; i++) {
    let edad = parseInt(prompt("Ingrese edad #" + (i + 1) + ": "));
    
    if (edad >= 18) {
        sumaMayores += edad;
        countMayores++;
    } else {
        sumaMenores += edad;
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