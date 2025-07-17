let calculation = localStorage.getItem('calculation') || '';
 
const pTagElement = document.querySelector('.js-calculation');

pTagElement.innerHTML = `${calculation}`; 

function updateCalculation (entry, method = '') {

  if (method === 'eval') {
    calculation = eval(calculation);

    // instead of displaying in the console
    // console.log(`Answer: ${calculation}`);

    // we'll display it in the web page itself
    pTagElement.innerHTML = `${calculation}`; 

    // reset the calculation entry
    calculation = '';

    // remove the calculation in the localStorage
    localStorage.removeItem('calculation');
  } else {
    calculation += entry;
    
    // save calculation in the localStorage
    localStorage.setItem('calculation', calculation)
    
    // instead of displaying in the console
    // console.log(calculation);

    // we'll display it in the web page itself
    pTagElement.innerHTML = `${calculation}`;
  }

  return calculation;
}