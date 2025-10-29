const prompt = require('prompt-sync')();
let frase = prompt('Ingrese una palabra:');
let longitud = frase.length;
console.log('La frase tiene ' + longitud + ' caracteres.');