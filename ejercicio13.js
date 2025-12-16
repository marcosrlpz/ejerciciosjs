const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function finderName(param) {

  for (let i = 0; i < param.length; i++) {
    if (param[i] === 'nombreABuscar') {
      return [true, i];
    }
  }
  return false;
}

console.log(finderName(nameFinder, 'Steve')); 
console.log(finderName(nameFinder, 'Nick'));  
