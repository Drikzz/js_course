// MY SOLUTION
// const jsGamingButton = document.querySelector('.js-gaming-button');

// const jsMusicButton = document.querySelector('.js-music-button');

// const jsTechButton = document.querySelector('.js-tech-button');

// let buttonElement = '';

function toggle (selector) {

  // on and off all buttons
  // if (buttonElementParam.classList.contains('is-toggled')) {
  //   buttonElementParam.classList.remove('is-toggled');
  // } else {
  //   buttonElementParam.classList.add('is-toggled'); 
  // }

  // one button can be only turned on
  // MY SOLUTION, complicated
  // if (buttonElementParam.classList.contains('is-active')) {
  //   buttonElementParam.classList.remove('is-active');
  //   buttonElementParam.classList.remove('is-toggled');

  // } else if (buttonElementParam === jsGamingButton) {
    
  //   jsGamingButton.classList.add('is-active');
  //   jsGamingButton.classList.add('is-toggled');

  //   jsMusicButton.classList.remove('is-active');
  //   jsMusicButton.classList.remove('is-toggled');
  //   jsTechButton.classList.remove('is-active');
  //   jsTechButton.classList.remove('is-toggled');

  // } else if (buttonElementParam === jsMusicButton) {

  //   jsMusicButton.classList.add('is-active');
  //   jsMusicButton.classList.add('is-toggled');

  //   jsGamingButton.classList.remove('is-active');
  //   jsGamingButton.classList.remove('is-toggled');
  //   jsTechButton.classList.remove('is-active');
  //   jsTechButton.classList.remove('is-toggled');

  // } else if (buttonElementParam === jsTechButton) {

  //   jsTechButton.classList.add('is-active');
  //   jsTechButton.classList.add('is-toggled');

  //   jsGamingButton.classList.remove('is-active');
  //   jsGamingButton.classList.remove('is-toggled');
  //   jsMusicButton.classList.remove('is-active');
  //   jsMusicButton.classList.remove('is-toggled');
  // }

  const button = document.querySelector(selector);
  
  if (!button.classList.contains('is-toggled')) {
    // check for any previous buttons that is active
    // and turn it off

    checkToggledButtons();

    button.classList.add('is-toggled');
  } else {
    button.classList.remove('is-toggled');
  }
}

function checkToggledButtons() {
  
  const toggledButton = document.querySelector('.is-toggled');

  if (toggledButton) {
    toggledButton.classList.remove('is-toggled');
  }
}