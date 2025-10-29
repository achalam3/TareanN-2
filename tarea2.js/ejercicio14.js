const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Ingrese un número: "));
console.log("Tabla del " + numero + ":");

for (let i = 1; i <= 10; i++) {
    console.log(numero + " × " + i + " = " + (numero * i));
}