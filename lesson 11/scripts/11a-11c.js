// 11a
console.log('11a');

const nums = [10, 20, 30];
  console.log(nums);
  nums[nums.length - 1] = 99;

  console.log(nums);

// 11b
console.log('11b');

sampleArray = [1, 20, 22, 24, 25];
sampleArray2 = ['hello', 'hi', 'good'];
getLastValue(sampleArray);
getLastValue(sampleArray2);

function getLastValue(arrayParam) {
  const length = arrayParam.length;
  const lastValue = arrayParam[length - 1];
  console.log(lastValue);
}

// 11c
console.log('11c');
arraySwap(sampleArray);
arraySwap(sampleArray2);

function arraySwap(array) {
  const firstArrayValue = array[0];
  // console.log(firstArrayValue);
  
  const lastArrayValue = array[array.length - 1];
  // console.log(lastArrayValue);
  
  let swapArray = [];

  for (let i = 0; i < array.length; i++) {
    const lastIndex = array.length - 1;
    // console.log(lastIndex);

    if (i === 0) {
      swapArray.push(lastArrayValue);
    } else if (i === lastIndex) {
      swapArray.push(firstArrayValue);
    } else {
      swapArray.push(array[i]);
    }
  }

  console.log(swapArray);
}