'use strict';

function calling(fn) {
  fn('blue');
}

calling((blue) => console.log('first', blue));

//  Recursion

function factorial(fn, n) {
  if (n === 0) return 1;
  factorial(n - 1);
  // return n * factorial(n - 1);
}
let btnSubmit = document.querySelector('.btn');

btnSubmit.addEventListener('click', formSubmit);

let counter = 0;
const para = document.querySelector('#showError');
function formSubmit() {
  if (counter === 3) {
    para.style.display = 'block';
    para.textContent = '3 attempts reached';
    console.log(`3 attempts reached`);
    setTimeout(() => {
      para.style.display = 'none';
      para.textContent = '';
      console.log(` cleared`);
    }, 1000);
    return;
  }
  console.log('clicked');
  counter++;
}
// console.log(factorial(3));
