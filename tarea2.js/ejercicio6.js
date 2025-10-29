const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese frases publicitarias separadas por coma: ");
let frases = entrada.split(',').map(f => f.trim());

for (let i = 0; i < frases.length; i++) {
    let cantidad = frases[i].length;
    console.log('"' + frases[i] + '" → ' + cantidad + ' caracteres');
}
