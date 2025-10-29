const prompt = require('prompt-sync')();

let frase = prompt('Ingrese una frase: ');
let vocal = prompt('Ingrese la vocal que desea contar: ').toLowerCase();

let contador = 0;

for (let i = 0; i < frase.length; i++) {
    if (frase[i].toLowerCase() === vocal && 'aeiou'.includes(vocal)) {
        contador++;
    }
}

console.log('La vocal "' + vocal + '" aparece ' + contador + ' veces.');
