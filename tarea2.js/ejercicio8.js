const prompt = require("prompt-sync")();
let entrada = prompt("Ingrese nombres de productos separados por coma: ");
let productos = entrada.split(',').map(p => p.trim());

for (let i = 0; i < productos.length; i++) {
    let original = productos[i];
    let invertido = '';

    for (let j = original.length - 1; j >= 0; j--) {
        invertido += original[j];
    }

    console.log('"' + original + '" → "' + invertido + '"');
}