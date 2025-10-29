const prompt = require("prompt-sync")();

let n = parseInt(prompt("Ingrese cuántos números desea ingresar: "));
let contadorNegativos = 0;

for (let i = 0; i < n; i++) {
    let numero = parseFloat(prompt("Ingrese el número #" + (i + 1) + ": "));
    if (numero < 0) {
        contadorNegativos++;
    }
}

console.log("Cantidad de negativos: " + contadorNegativos);