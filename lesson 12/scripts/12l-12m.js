console.log('12l');

function countPositive (nums) {
  let Posi = 0;

  nums.forEach((value) => {
    if (value > 0) {
      Posi++;
    }
  });

  return Posi;
};

console.log(countPositive([1, -3, 5]));
console.log(countPositive([-2, 3, -5, 7, 10]));

console.log(`
`);
console.log('12m');

function addNum(array, num) {
  return array.map(value => value + num);
}

console.log(addNum([1, 2, 3], 2));
console.log(addNum([-2, -1, 0,  99], 2));