for (let i = 1; i <= 105; i = i + 1) {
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
    console.log(i);
  } else {
    console.log(salida);
  }
}
