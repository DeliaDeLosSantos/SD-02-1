const prompt = require("prompt-sync")();

let buzzWords = [
  "Fizz",
  "Buzz",
  "Woof",
  "Bark",
  "Awoo",
  "Bang",
  "Boom"
];


let primos = [3, 5, 7, 11, 13, 17, 19];

let limite = Number(prompt("Ingresa la cantidad de lineas a generar: "));
let resultados = [];

for (let i = 1; i <= limite; i = i + 1) {
  let salida = "";

  for (let j = 0; j < primos.length; j = j + 1) {
    if (i % primos[j] === 0) {
      salida = salida + buzzWords[j];
    }
  }

  if (salida === "") {
    resultados.push(i);
  } else {
    resultados.push(salida);
  }
}

console.log(resultados);