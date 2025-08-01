/*
// 18a
const xhr = new XMLHttpRequest;
xhr.addEventListener('load', () => {
  console.log(xhr.response);
});
xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();

// 18b
const promise = fetch('https://supersimplebackend.dev')
  .then((response) => {
    return response.text();
  }).then((value) => {
    console.log(value);
  });

// 18c
async function getResponse() {
  
  const response = await fetch('https://supersimplebackend.dev');

  const result = await response.text();

  console.log(result);
}

getResponse();
*/

// 18d
async function sendGreeting() {

  try {
    const response = await fetch('https://supersimplebackend.dev/greeting', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // 18g
      // body: JSON.stringify({ name: "Aldrikz" })
    });

    if (response.status >= 400) {
      throw response;
    }
    const result = await response.text();

    console.log(result);
    
  } catch(error) {
    if (error.status === 400) {
      console.log(await error.json());
    } else {
      console.log('Network error. Please try again later.');

    }
  }
}

sendGreeting();                    

// 18e
async function sendRequestToAmazon() {

  try {
    const response = await fetch('https://amazon.com');

    const result = await response.json();

    console.log(result);
    
  } catch(error) {
    console.log('CORS error. Your request was blocked by the backend');
  }
}

sendRequestToAmazon();
