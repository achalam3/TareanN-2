const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese los números separados por coma: ");
let numeros = entrada.split(',').map(n => parseFloat(n.trim()));

let contadorNegativos = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] < 0) {
        contadorNegativos++;
    }
}

console.log("Cantidad de números negativos: " + contadorNegativos);