
// 11l - 11m
console.log('11l - 11m minMax');

minMax([1, -3, 5, -100]);
minMax([-2, 3, -5, 7, 10]);
minMax([-2, -5, -3, -3]);
minMax([]);
minMax([10]);

// console.log(object);

function minMax(array) {
  
  const object = {};

  if (array) {
    object.min = array[0];
    object.max = array[0];

    let currentNum = 0;

    for (let i = 0; i < array.length; i++) {
      
      currentNum = array[i];

      if (currentNum < object.min) {
        object.min = currentNum;
      } else if (currentNum > object.max) {
        object.max = currentNum;
      }

    }

  } else {
    object.min = null;
    object.max = null;
  }
  
  // console.log(currentNum);
  console.log(object);
}

console.log(`
  
  `);
console.log('11n countWords');

let listOfFruits = {};
let counter = 0;

function countWords(arrayParam) {
  
  for (let i = 0; i < arrayParam.length; i++) {
    
    let currentWord = arrayParam[i];
    
    if (listOfFruits[currentWord]) {
      listOfFruits[currentWord] += 1;
    } else {
      listOfFruits[currentWord] = 1;
    }
    
  }
  console.log(listOfFruits);
  
}

// countWords(['apple', 'grape', 'apple', 'apple']);
countWords(['aldrikz', 'aldrikz', 'dean', 'aldrikz', 'art', 'myke', 'myke']);