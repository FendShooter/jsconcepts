// 'use strict';
const btn = document.querySelector('.btn-primary');
const btnSection = document.querySelector('.btn-section');

const person = {
  name: 'junior',
  age: 36,
  sing: function () {
    console.log(this);
    return `${this.name} sings LA LA LA LA`;
  },
};

console.log(person.sing());
const s = person.sing;
// console.log(s());

class Cat {
  constructor(name) {
    this.name = name;
  }

  sing() {
    console.log(this);
    return ` ${this.name}`;
  }
}

const blue = new Cat('blue');

const dog = new Cat('green');
console.log(blue);
console.log(blue.sing());

const blueCat = blue.sing;

console.log(blueCat.call(dog));

const client = {
  name: 'junior',
  age: 32,
  address: {
    city: 'Bronx',
  },
};

class Book {
  fullAddress(newValue) {
    console.log(this);
    return `${this.name} ${this.address.city} ${newValue}`;
  }
}
const book = new Book();

const getClient = book.fullAddress.bind(client, 'nyc');

console.log(getClient());

const conan = {
  name: 'conan',
  city: 'los Angeles',
  sing() {
    console.log('THIS IS: ', this);
    console.log(`${this.name} sings LA LA LA LA todo`);
  },
};

btn.addEventListener('click', conan.sing.bind(conan));
// btn.addEventListener('click', conan.sing.bind(conan));

function sing() {
  console.log('THIS IS: ', this);
  console.log(`${this.name} sings LA LA LA LA todo`);
}

class Counter {
  constructor(startNum = 0, incAmount = 1) {
    this.count = startNum;
    this.incAmount = incAmount;
  }
  start() {
    console.log(this);
    // setInterval(() => {
    //   this.incrementAndPrint();
    //   // this.incrementAndPrint.bind(this);
    // }, 1000);
    setInterval(this.incrementAndPrint.bind(this), 1000);
  }

  incrementAndPrint() {
    console.log(this.count);
    this.count += this.incAmount;
  }
  static async simple() {}
}

const counter = new Counter();
console.log(counter.constructor === Counter);
console.log(counter.__proto__ === Counter.prototype);

// counter.start();

// function Dog(name, breed) {
//   this.name = name;
//   this.breed = breed;
//   this.break = function () {
//     console.log(this);
//   };
// }

class Dog {
  constructor(name, breed) {
    this.name = name;
    this.breed = breed;
  }

  bark() {
    return `${this.name} says woof`;
  }
  sleep() {
    return `${this.name} is sleeping`;
  }
}

const wyatt = new Dog('Wyatt', 'bull dog');

console.log(wyatt.bark());

console.log(Object.getPrototypeOf(wyatt));
console.log(wyatt.__proto__);

const newwyatt = Object.create(wyatt);
// const newwyatt = Object.assign(wyatt, {});

console.log(newwyatt);

const user = {
  name: 'Alice',
  greet() {
    return `Hi i'm ${this.name}`;
  },
};

console.log(user.greet());

const paul = {
  name: 'paul',
};

// console.log('paul', paul());

console.log(user.greet.call(paul));
function showThis() {
  return this;
}

const obj = {showThis};

console.log(showThis());
console.log(obj.showThis());
console.log(showThis.call({}));

// ! EXERCISE;

class Player {
  constructor(name) {
    this.name = name;
    this.score = 0;

    // Approach 1: Bind in constructor
    this.incrementBound = this.incrementBound.bind(this);
  }

  // Regular method - needs binding when used as callback
  incrementBound() {
    this.score++;
    console.log(this.score);
    return this.score;
  }

  // Approach 2: Arrow function class field
  incrementArrow = () => {
    this.score++;
    console.log(this.score);

    return this.score;
  };

  // Approach 3: Bind at call site (inline)
  regularIncrement() {
    this.score++;
    console.log(this.score);

    return this.score;
  }
}

const player = new Player('Alice');

// All these work correctly:
setTimeout(player.incrementBound, 100); // Approach 1
setTimeout(player.incrementArrow, 100); // Approach 2
setTimeout(player.regularIncrement.bind(player), 100); // Approach 3
setTimeout(() => player.regularIncrement(), 100); // Approach 3 alt

class FormUI {
  constructor() {
    this.inputSearch = document.querySelector('.inputSearch');
    this.query = '';
    this.inputSearch.addEventListener('input', this.handleInput.bind(this));
  }

  handleInput(event) {
    this.query = event.target.value;
    console.log(this.query);
    console.log('this', this);
  }
}

new FormUI();

const animalProto = {
  speak() {
    return `${this.name} makes a sound.`;
  },
  eat(food) {
    return `${this.name} eats ${food}.`;
  },
};

console.log(animalProto);

const BASE_URL = `https://dummyjson.com/users`;

// const allPromises = [fetch(`${BASE_URL}/1`)];
const allPromises = [
  fetch(`${BASE_URL}/2`),
  fetch(`${BASE_URL}/1`),
  fetch(`${BASE_URL}/3`),
  fetch(`${BASE_URL}/4`),
];

// Promise.all(allPromises)
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));

// with async

async function getAsyncFun() {
  try {
    const all = await Promise.race(allPromises);
    return all;
  } catch (error) {
    console.log(error);
  }
}
Promise.resolve('hello')
  .then((str) => str.toUpperCase()) // 'HELLO'
  .then((str) => str + '!') // 'HELLO!'
  .then((str) => str.repeat(3)) // 'HELLO!HELLO!HELLO!'
  .then((str) => str.split('!')) // ['HELLO', 'HELLO', 'HELLO', '']
  .then((arr) => arr.filter((s) => s.length)) // ['HELLO', 'HELLO', 'HELLO']
  .then((arr) => arr.length) // 3
  .then((count) => console.log(count)); // Logs: 3

Promise.resolve('done')
  .then((res) => res.toUpperCase())
  .then((res) => res.split(''))
  .then((res) => res.toReversed())
  .then((res) => console.log(res));
