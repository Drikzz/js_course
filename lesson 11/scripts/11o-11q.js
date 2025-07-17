// 11o
console.log('11o 11p checkIndex');

let searchIndex = 0;

function checkIndex(arrayParam) {
  
  for (let i = 0; i < arrayParam.length; i++) {

    if (arrayParam[i] === 'search') {
      searchIndex = [i];
      break;
    } else {
      searchIndex = false;
    }
    
  }

  if (searchIndex) {
    return `search index is at: ${searchIndex}`;
  } else {
    return -1;
  }

}

console.log(checkIndex(['hello', 'world', 'search', 'good', 'search']));
console.log(checkIndex(['hello', 'world', 'good']));
console.log(`
  
  `);

// 11q findIndex
console.log(`11q findIndex`);

let wordIndex = 0;

function findIndex(arrayParam, word) {
  
  for (let i = 0; i < arrayParam.length; i++) {

    if (arrayParam[i] === `${word}`) {
      wordIndex = [i];
      break;
    } else {
      wordIndex = false;
    }
    
  }

  if (wordIndex) {
    return `${word} index is at: ${wordIndex}`;
  } else {
    return -1;
  }

}

console.log(findIndex(['find', 'index', 'hello', 'world', 'one'], 'one'));
console.log(findIndex(['green', 'red', 'blue', 'red'], 'red'));
console.log(findIndex(['green', 'red', 'blue', 'red'], 'yellow'));