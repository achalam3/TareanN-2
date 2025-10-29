const prompt = require("prompt-sync")();

// Entrada dinámica: cargos separados por coma
let entrada = prompt("Ingrese nombres de cargos separados por coma: ");
let cargos = entrada.split(',').map(c => c.trim());

for (let i = 0; i < cargos.length; i++) {
    let palabras = cargos[i].split(' ');
    let iniciales = '';

    for (let j = 0; j < palabras.length; j++) {
        iniciales += palabras[j][0].toUpperCase() + '.';
    }

    console.log('"' + cargos[i] + '" → ' + iniciales);
}
