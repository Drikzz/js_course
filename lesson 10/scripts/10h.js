// String(25);
// console.log('25' - 5);
// console.log('25' + 5);

// window.document
// window.console.log('window');
// window.alert
// ani

function handleCostKeyDown(event) {
  if (event.key === 'Enter') {
    calculateTotal();
  }
}

function subscribe() {
  const buttonElement = document.querySelector('.js-subscribe-button');
  
  if (buttonElement.innerText === 'Subscribe') {
    buttonElement.innerHTML = 'Subscribed';
    buttonElement.classList.add('is-subscribed');
  } else {
    buttonElement.innerHTML = 'Subscribe';
    buttonElement.classList.remove('is-subscribed');
  }
}

function calculateTotal() {
  const inputElement = document.querySelector('.js-cost-input');
  const outputElement = document.querySelector('.js-total-cost');
  outputElement.classList.remove('error-total-cost');
  let cost = Number(inputElement.value);
  
  if (cost < 40 && cost >= 1) {

    cost = cost + 10;
    outputElement.innerHTML = `Cost $${cost}`;

  } else if (cost >= 40) {

    outputElement.innerHTML = `Cost $${cost}`;

  } else {
    
    outputElement.innerHTML = 'Error: cost cannot be less than $0';
    outputElement.classList.add('error-total-cost');
  }

}