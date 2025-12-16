const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(param) {
  let result = [];
  
  for (let i = 0; i < param.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j] === param[i]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result.push(param[i]);
    }
  }
  
  return result;
}

console.log(removeDuplicates(duplicates));
