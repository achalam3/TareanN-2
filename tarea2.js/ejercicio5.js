const prompt = require("prompt-sync")();

let nombre = prompt('Ingrese la frase: ');
let partes = nombre.split(' ');
let ini = '';

for (let i = 0; i < partes.length; i++) {
    ini += partes[i][0].toLowerCase() + '.';
}

console.log('Las iniciales son: ' + ini);