console.log('12n');
function removeEgg(foods) {

  console.log(foods.filter((food) => food !== 'egg'));
}

removeEgg(['egg', 'apple', 'egg', 'egg', 'ham']);

console.log(`
`);
console.log('12o');

function removeEgg2(foods) {
  let eggCount = 0;

  return foods.filter((food) => {
    if (food === 'egg' && eggCount < 2) {
      eggCount++;
      return false;
    }
    return true;
  });
  
}

console.log(removeEgg2(['egg', 'apple', 'egg', 'egg', 'ham']));