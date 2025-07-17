let messages = 1;
let sender = 'Baby ko ✨';

setInterval(function() {
  
  if (messages > 0) {
    document.title = `(${messages}) ${sender} sent a message`; 
  } else {
    document.title = 'Messenger';
  }

}, 1000);

function NumberChange(paramAction) {

  const minimum = 0;

  if (paramAction === 'add') {
    messages++;
  } else if (paramAction === 'remove' && messages > 0) {
    messages--;
  }
}