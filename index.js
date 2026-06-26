'use strict';

const inputSearch = document.querySelector('#search');
// let debounceTimer;

// let onceInstance = debounce((event) => {
//   console.log(event);
//   console.log('making api calls');

//   console.log('calling...');
// }, 1000);

// inputSearch.addEventListener('input', (event) => {
//   onceInstance(event.target?.value);
// });
// // inputSearch.addEventListener('input', () => {
// //   clearTimeout(debounceTimer);
// //   debounceTimer = setTimeout(() => {
// //     console.log('making api calls');
// //   }, 1000);
// // });

// function debounce(fn, delay) {
//   let timer;
//   return (...args) => {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       fn(...args);
//     }, delay);
//   };
// }

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
      // fn.apply(this, args);
    }, delay);
  };
}
const instanceDebounce = debounce((data) => {
  console.log(data);
  console.log('making api call again and again');
}, 2000);

inputSearch.addEventListener('input', (event) => {
  instanceDebounce(event.target.value);
});

const boxOne = document.querySelector('.box1');
const boxTwo = document.querySelector('.box2');

let angle = 0;
let angle2 = 0;
function makeWithInterval() {
  boxOne.style.transform = `rotate(${angle}deg)`;
  angle += 2;
}
function madeWithRequestAnimation() {
  boxTwo.style.transform = `rotate(${angle}deg)`;
  angle2 += 2;
  requestAnimationFrame(madeWithRequestAnimation);
}

setInterval(makeWithInterval, 16);
requestAnimationFrame(madeWithRequestAnimation);
