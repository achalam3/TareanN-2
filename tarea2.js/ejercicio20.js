const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese los números separados por coma: ");
let numeros = entrada.split(',').map(n => parseInt(n.trim()));

let sumaPares = 0, sumaImpares = 0;
let countPares = 0, countImpares = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        sumaPares += numeros[i];
        countPares++;
    } else {
        sumaImpares += numeros[i];
        countImpares++;
    }
}

if (countPares > 0) {
    let promedioPares = sumaPares / countPares;
    console.log("Promedio de pares: " + promedioPares.toFixed(2));
} else {
    console.log("No se ingresaron números pares.");
}

if (countImpares > 0) {
    let promedioImpares = sumaImpares / countImpares;
    console.log("Promedio de impares: " + promedioImpares.toFixed(2));
} else {
    console.log("No se ingresaron números impares.");
}
