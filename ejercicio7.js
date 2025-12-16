function getMaxNumber(numberOne, numberTwo) {
  // Opción 1: Math.max
  return Math.max(numberOne, numberTwo);
  
  // Opción 2: Condicional if 
   if (numberOne > numberTwo) {
   return numberOne;
   } else {
   return numberTwo;
  }
}

// Pruebas
console.log("7.1 Max(10, 5):", getMaxNumber(10, 5));     
console.log("7.2 Max(3, 7):", getMaxNumber(3, 7));       
console.log("7.3 Max(0, 0):", getMaxNumber(0, 0));       
