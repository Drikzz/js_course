// 11d - For Loop
console.log('11d');
for (let i = 0; i <= 10; i += 2) {
  console.log(i);
}

// 11e - For Loop
console.log(`
  
  `);
console.log('11e');
for (let i = 5; i >= 0; i--) {
  console.log(i);
}


// 11f - 11e - While Loops
console.log(`
  
  `);
console.log('11f 11d While Loop');

// For Loop Version
// for (let i = 0; i <= 10; i += 2) {
//   console.log(i);
// }


// While Loop Version
let i = 0;

while (i <= 10) {
  console.log(i);
  i += 2;
}

// 11e - For Loop
console.log(`
  
  `);
console.log('11f 11e While Loop');

// For Loop Version
// for (let i = 5; i >= 0; i--) {
//   console.log(i);
// }

// While Loop Version
let index = 5;
while (index >= 0) {
  console.log(index);
  index--;
}

// 11g
console.log(`
  
  `);
console.log('11g 11h Increase by 1 and Function');

const myArray = [1, 2, 3];
const myArray1 = [-2, -1, 0, 1, 2];
const myArray2 = [-88, -6, 0, 10, 99];
const addedOneArray = [];

console.log('Original Array:')
console.log(myArray);
console.log(myArray1);
console.log(myArray2);

console.log(``);
console.log('Added one:');
addOne(myArray);
addOne(myArray1);
addOne(myArray2);

//11h
function addOne(array) {

  // 11g
  for (let i = 0; i < array.length; i++) {
    const newValue = array[i] + 1;
    addedOneArray[i] = newValue; 
  }

  console.log(addedOneArray);
}

// 11i Add Num
console.log(`
  
  `);
console.log('11i AddNum');

const addNumArray = [];

const array = [1, 2, 3];
const array2 = [-2, -1, 0, 99];

console.log('Original Array:');
console.log(array);
console.log(array2);

console.log(``);
console.log('Added One New Array:');
addNum(array, 2);
addNum(array, 3);
addNum(array2, 2);

// addNum();

function addNum(array, num) {

  for (let i = 0; i < array.length; i++) {
    const newValue = array[i] + num;
    addNumArray[i] = newValue;
  }
  console.log(addNumArray);
}

// 11j Add Num
console.log(`
  
  `);
console.log('11j AddArrays');

const addArr = [
  [1, 1, 2],
  [1, 1, 3],
  [1, 2, 3],
  [4, 5, 6],
  [1, 2, 3, 4]
];

let lengthOfArr = '';
let addedArrays = [];

console.log('Original Arrays:');

for (let i = 1; i < addArr.length; i++) {
  console.log(`addArr${i}: ` + addArr[i]);
}

console.log(``);
// console.log(getLength(addArr[0], addArr[1]));
addArrays(addArr[0], addArr[1]);
addArrays(addArr[2], addArr[3]);
addArrays(addArr[2], addArr[4]);

function addArrays(array1, array2) {
  
  lengthOfArr = Number(getLength(array1, array2));

  for (let i = 0; i < lengthOfArr; i++) {
    const sum = array1[i] + array2[i];
    addedArrays[i] = sum;
  }
  console.log(addedArrays);
}

function getLength(array1, array2) {

  if (array1.length > array2.length) {
    return array1.length;
  } else if (array2.length > array1.length) {
    return array2.length;
  } else {
    return array1.length;
  }
}

// 11k countPositive
console.log(`
  
  `);
console.log('11k countPositive');
console.log('Original Array: ');

const arrayName = [1, -3, 5];
const arrayName2 = [2, 3, 5, 7, 10];
let counter = 0;

console.log(arrayName);
console.log(arrayName2);

console.log(``);
countPositive(arrayName);
countPositive(arrayName2);

function countPositive(nums) {
  for (let i = 0; i < nums.length; i++) {
    // console.log(nums[i]);
    if (nums[i] > 0) {
      counter++;
    }
  }  
  console.log(`Positive number in ${nums} is: ${counter}`);
  counter = 0;
}
