const prompt = require("prompt-sync")();

// Entrada dinámica: ciudades separadas por coma
let entrada = prompt("Ingrese nombres de ciudades separados por coma: ");
let ciudades = entrada.split(',').map(c => c.trim());

let ciudadMayor = '';
let maxLetras = 0;

for (let i = 0; i < ciudades.length; i++) {
    let longitud = ciudades[i].length;
    if (longitud > maxLetras) {
        maxLetras = longitud;
        ciudadMayor = ciudades[i];
    }
}

console.log("La ciudad con más letras es '" + ciudadMayor + "' (" + maxLetras + " letras).");
