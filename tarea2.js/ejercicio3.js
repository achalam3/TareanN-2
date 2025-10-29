const prompt = require('prompt-sync')();

let palabra = prompt('Ingrese la palabra: ');
let invertido = '';

for (let i = palabra.length - 1; i >= 0; i--) {
    invertido += palabra[i];
}

console.log('Palabra invertida: ' + invertido);
