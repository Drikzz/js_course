// 11q findIndex
console.log(`11q findIndex`);

let wordIndex = 0;

function findIndex(arrayParam, word) {
  
  for (let i = 0; i < arrayParam.length; i++) {

    if (arrayParam[i] === word) {
      return i;
    }
  }
  return -1;
}

function unique(array) {

  let uniqueArray = [];
  
  for (let i = 0; i < array.length; i++) {
    
    let currentWord = array[i];

    if (findIndex(uniqueArray, currentWord) === -1) {
      uniqueArray.push(currentWord);
    }
  }

  return uniqueArray;
};

console.log(unique(['green', 'red', 'blue', 'red', 'red'], 'yellow'));
console.log(unique(['find', 'index', 'hello', 'world', 'one'], 'one'));
console.log(findIndex(['find', 'index', 'hello', 'world', 'one'], 'one'));
console.log(findIndex(['green', 'red', 'blue', 'red'], 'red'));
console.log(findIndex(['green', 'red', 'blue', 'red'], 'red'));