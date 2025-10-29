const prompt = require("prompt-sync")();

let n = parseInt(prompt("Ingrese cantidad de números: "));
let sumaPares = 0, sumaImpares = 0;
let countPares = 0, countImpares = 0;

for (let i = 0; i < n; i++) {
    let numero = parseInt(prompt("Ingrese el número #" + (i + 1) + ": "));
    
    if (numero % 2 === 0) {
        sumaPares += numero;
        countPares++;
    } else {
        sumaImpares += numero;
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