const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese los números separados por coma: ");
let numeros = entrada.split(',').map(n => parseInt(n.trim()));

for (let i = 0; i < numeros.length; i++) {
    let numero = numeros[i];
    console.log("Tabla del " + numero + ":");

    let fila = "";
    for (let j = 1; j <= 10; j++) {
        fila += (numero * j) + (j < 10 ? ", " : "");
    }

    console.log(fila + "\n");
}
