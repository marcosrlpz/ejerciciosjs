const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumAll(param) {
  let suma = 0;
  
  for (let i = 0; i < param.length; i++) {
    suma += param[i];
  }
  return suma;
}

console.log("9.1 Suma total:", sumAll(numbers));  
console.log("9.2 Test vacío:", sumAll([]));     
console.log("9.3 Test simple:", sumAll([10]));    
