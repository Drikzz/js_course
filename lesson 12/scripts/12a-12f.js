console.log(`12a`);
let add = () => console.log(2 + 3);
add();
add();

console.log(`
  `);

console.log(`12b hehe`);

function runTwice(fun) {
  fun();
  fun();
};

runTwice(() => console.log('12b'));

runTwice(add);

console.log(`
  `);

console.log(`12C-12D`);

let clickFlag = false;

document.querySelector('.js-start-button')
  .addEventListener('click', () => processBtn());

function processBtn() {
  const button = document.querySelector('.js-start-button');

  button.innerHTML = 'Loading';

  if (!clickFlag) {
    setTimeout(() => {
      button.innerHTML = 'Finished!';
      alert('⚠️ SYSTEM BREACH DETECTED!\nData may be delicious.\nInitiating hacking protocols...');
    }, 1000);


    clickFlag = true;
  } else if (clickFlag) {

    setTimeout(() => {
      button.innerHTML = 'Start!';
      alert('⚠️ SYSTEM BREACHED!\nData so delicious.\nTerminating protocols...');
    }, 1000);

    clickFlag = false;
  }
}

console.log(`
  `);

console.log(`12E- 12F`);

let flag = false;
let id;

document.querySelector('.js-add-to-cart-button')
  .addEventListener('click', () => addToCart());

function addToCart() {
  const addNotifyLabel = document.querySelector('.js-added-notify');

  addNotifyLabel.innerHTML = 'Added';
  
  if (!flag) {

    id = setTimeout(() => addNotifyLabel.innerHTML = '', 2000);
    
    flag = true;

  } else if (flag) {

    clearTimeout(id);

    id = setTimeout(() => addNotifyLabel.innerHTML = '', 2000);
  }
}