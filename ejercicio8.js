const avengers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];

function findLongestWord(param) {
  let longest = param[0];  
  
  for (let i = 1; i < param.length; i++) {
    if (param[i].length > longest.length) {
      longest = param[i];  
    }
  }
  return longest;
}
console.log("8.1 Más largo:", findLongestWord(avengers));  

