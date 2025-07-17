
const foods = ['egg', 'apple', 'egg', 'egg', 'ham'];
let result = [];
let eggCounter = 0;

function removeEgg(array) {

  let copyArray = array.slice();

  copyArray = copyArray.reverse();

  for (let i = 0; i < copyArray.length; i++) {
    
    if (copyArray[i] === 'egg') {
      eggCounter++;
      
      if (eggCounter > 2) {
        result.push(copyArray[i]);
      } else {
        continue;
      }
      
    } else {
      result.push(copyArray[i]);
    }
  }

  return result.reverse();
}

// console.log(removeEgg(['egg', 'apple', 'egg', 'egg', 'ham']));
console.log(removeEgg(foods));
console.log(foods);