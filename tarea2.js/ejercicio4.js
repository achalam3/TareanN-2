const prompt = require("prompt-sync")();

let a = prompt('Ingrese el nombre de una ciudad: ');
let b = prompt('Ingrese el nombre de otra ciudad: ');

let i = 0;
let j = 0;

for (let k = 0; k < a.length; k++) {
    i++;
}

for (let k = 0; k < b.length; k++) {
    j++;
}

if (i > j) {
    console.log('La palabra "' + a + '" tiene más letras.');
} else if (i < j) {
    console.log('La palabra "' + b + '" tiene más letras.');
} else {
    console.log('Ambas palabras tienen la misma cantidad de letras.');
}
