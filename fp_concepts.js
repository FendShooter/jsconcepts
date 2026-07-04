'use strict';
//  Imperative Programming

let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}

// Declarative Programming

const decP = [1, 2, 3, 4, 5].reduce((acc, curr) => acc + curr, 0);

console.log(decP);

function multiply(a, b) {
  return a * b;
}

function partial(fn, ...fixedArgs) {
  return (...remainingArgs) => {
    return fn(...fixedArgs, ...remainingArgs);
  };
}
const double = partial(multiply, 2);
console.log('double', double(80));

//  composite

function lowerCase(str) {
  return str.toLowerCase();
}
function sliptWords(str) {
  return str.split(' ');
}
function widthDash(str) {
  return str.join('-');
}
widthDash(sliptWords(lowerCase('MY FAV FOOD')));

function compose(fn1, f2) {
  return function (value) {
    return fn2(fn1(value));
  };
}

function replaceLetter(str) {
  return str.replaceAll('a', '$');
}
// !  WRITTEN A  FANCIER COMPOSE  FUNCTIONS
function compose2(...functions) {
  return (data) => {
    return functions.reduceRight((val, func) => func(val), data);
  };
}
const result = compose2(replaceLetter, widthDash, sliptWords, lowerCase);

//  Curring function

function curry(a) {
  return (b) => {
    return (c) => {
      return a + b + c;
    };
  };
}

const res2 = curry(2)(3)(5);
console.log(res2);
