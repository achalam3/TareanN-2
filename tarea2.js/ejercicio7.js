const prompt = require("prompt-sync")();

let entrada = prompt("Ingrese varias frases separadas por coma: ");
let vocal = prompt("Ingrese la vocal que desea contar: ").toLowerCase();

let frases = entrada.split(',').map(f => f.trim());

for (let i = 0; i < frases.length; i++) {
    let contador = 0;
    let frase = frases[i];

    for (let j = 0; j < frase.length; j++) {
        if (frase[j].toLowerCase() === vocal) {
            contador++;
        }
    }

    console.log('"' + frase + '" → ' + contador + ' ' + (contador === 1 ? 'vez' : 'veces') + ' la "' + vocal + '"');
}
