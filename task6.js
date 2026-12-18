const prompt = require("prompt-sync")();

let limite = Number(prompt("Ingresa la cantidad de lineas a generar: "));
let resultados = [];

for (let i = 1; i <= limite; i = i + 1) {
  let salida = "";

  if (i % 3 === 0) {
    salida = salida + "Fizz";
  }
  if (i % 5 === 0) {
    salida = salida + "Buzz";
  }
  if (i % 7 === 0) {
    salida = salida + "Woof";
  }

  if (salida === "") {
    resultados.push(i);
  } else {
    resultados.push(salida);
  }
}

console.log(resultados);