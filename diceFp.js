'use strict';

const getRandomRoll = () => Math.floor(Math.random() * 6) + 1;
const checkWin = (roll) => roll === 6;
const rolledDice = (display) => () => {
  const rolled = getRandomRoll();
  const message = checkWin(rolled)
    ? `you rolled ${rolled} you win!`
    : `you rolled ${rolled} Try again!`;
  display.textContent = message;
};
const createDiceGame = (rollBtnId, resultDisplayId) => {
  const rollBtn = document.querySelector('#rollBtnId');
  const display = document.querySelector('#resultDisplayId');

  rollBtn.addEventListener('click', rolledDice(display));
};

createDiceGame();

getFlip(3, 5);

const bestNumbers = [2, 8, 10, 3, 4];
function sortNum(arr) {
  return arr.toSorted((a, b) => b - a);
}

console.log(sortNum(bestNumbers));
console.log(bestNumbers);

const products = [
  {name: 'Laptop', price: 1000, inStock: true},
  {name: 'Phone', price: 500, inStock: false},
  {name: 'Tablet', price: 300, inStock: true},
  {name: 'Watch', price: 200, inStock: true},
];

const product = products.filter((product) => product.price >= 300);
const info = {name: 'shoes', price: 175, inStock: 'na'};
const result = products.toSpliced(2, 0, info);
console.log(products);
console.log(result);

products.forEach((product) => console.log(product.name.toUpperCase()));

const getSum = products.reduce((acc, curr) => acc + curr.price, 0);
// .map((product) => product.price)

console.log(getSum);

const hugeArray = Array.from({length: 10}, (_, i) => ({
  id: i,
}));
console.log(hugeArray);

const users2 = [
  {name: 'Alice', score: 85},
  {name: 'Bob', score: 92},
];

const curved2 = users2.map((user) => ({
  ...user,
  score: user.score + 5,
}));

console.log(curved2);
const add = (a) => (b) => (c) => console.log(a + b + c);

const add1 = add(2);
const add2 = add1(3);
const add3 = add2(5);
add3;

function partial(fn, ...args) {
  return (...remainingArgs) => {
    const info = [...args, ...remainingArgs];
    return fn.apply(this, info);
  };
}
const mul = (a, b, c) => a * b + c;

const double = partial(mul, 2);
console.log(' double', double(50, 10));

const collectInfo = () => {
  const pizzaSelect = document.querySelector('#pizza');
  const sizeSelect = document.querySelector('#size');
  const toppingSelect = document.querySelector('#topping');

  const oneSlice = orderPizzaCurring(sendOrder, pizzaSelect.value);
  oneSlice(sizeSelect.value, toppingSelect.value, 'simple');
};

const sendOrder = (a, b, c, d) => {
  console.log(a);
  console.log(b);
  console.log(c);
  console.log(d);
};

function orderPizzaCurring(fn, ...args) {
  return (...remainAgs) => {
    return fn(...args, ...remainAgs);
  };
}
const button = document.querySelector('#orderPizza');

button.addEventListener('click', collectInfo);

function flip(fn) {
  return (...args) => {
    const res = [...args].reverse();
    console.log('first');
    return fn(...res);
  };
}
const subtract = (a, b) => a - b;
const getFlip = flip(subtract);

console.log(getFlip(3, 5));
