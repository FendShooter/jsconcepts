('use strict');
import {person as example} from './objects.js';
// BUG: Modifying function parameter
// function processUsers(users) {
//   users.push({name: 'New User'}); // Mutates original!
//   return users;
// }

const myUsers = [{name: 'Alice'}];
processUsers(myUsers);
console.log(myUsers); // [{ name: "Alice" }, { name: "New User" }]

// FIX: Create a copy first
function processUsers(users) {
  const copy = [...users];
  copy.push({name: 'New User'});
  return copy;
}

function replace(obj) {
  obj = {new: 'object'}; // Only changes local parameter
}

let x = {old: 'object'};
replace(x);
console.log(x); // { old: "object" } — unchanged!

console.log('6' - '2');

console.log([1, 2] + [3, 4]);

let value = 23;

const str = value + '';
console.log(typeof str);

console.log(Number(undefined));

const num = 1;
const str2 = '1';

console.log(Object.is(num, str2));

let value2;
if (value2 == null) {
  console.log('some results');
}

console.log([] == ![]);

// const userPrompt = prompt('Type your age');
// const userPrompt = Number(prompt('Type your age'));
function getPrompt() {
  // if (Number.isNaN(userPrompt)) {
  if (Object.is(userPrompt, NaN)) {
    alert('type a number');
  }
}

// getPrompt();

// const myTri = {
//   a: 3,
//   b: 6,
//   getArea: () => {
//     return (this.a * this.b) / 2;
//   },
//   getHypo: function () {
//     return Math.sqrt(this.a ** 2 + this.b ** 2);
//   },
// };

// console.log(myTri.getArea());
class MyTri {
  constructor() {
    // this.a = 3;
    this.b = 6;
  }
  getArea(a) {
    return (this.getValidation = a * this.b) / 2;
  }
  getHypo() {
    return Math.sqrt(this.a ** 2 + this.b ** 2);
  }
  set getValidation(value) {
    if (Number.isNaN(value)) {
      throw new Error("It's not a number");
    }
    this.a = value;
  }
}

const values = new MyTri();
// values.a = 3;
console.log(values.getArea(3));
console.log(values);

class BankAccount {
  constructor(accountNumber, owner, balance = 0) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = balance;
  }
  deposit(amt) {
    this.balance += this.#validation(amt);
    console.log(
      `A deposit of ${amt} has been made. the total is ${this.balance}`,
    );
  }
  totalBalance() {
    return this.balance;
  }
  #validation(amount) {
    if (Number.isNaN(Number(amount)) || amount <= 0 || amount === 0) {
      throw new Error(`Can't deposit a negative amount`);
    }
    return amount;
  }
  withDraw(amt) {
    this.balance -= this.#validation(amt);
    console.log(
      `You withdrew of ${amt} has been made. the total is ${this.balance}`,
    );
  }
}

const isabel = new BankAccount('1250', 'isabel', 600);

isabel.deposit('400');

console.log(isabel.totalBalance());

isabel.withDraw('400');
// console.log(isabel.validation(0);

class Triangle {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }

  getArea() {
    return (this.a * this.b) / 2;
  }
  describe() {
    return `Area is ${this.getArea()}`;
  }
  getHypotenuse() {
    return Math.sqrt(this.a ** 2 + this.b ** 2);
  }
}

// class ColorTriangle extends Triangle{}
class SomeTriangle extends Triangle {
  constructor(a, b, color) {
    super(a, b);
    this.color = color;
  }

  describe() {
    console.log('hide all props');
  }
}

const triangle = new Triangle(3, 4);
console.log(triangle.getArea());
const extendedTriangle = new SomeTriangle(20, 5, 'red');

console.log(extendedTriangle);
console.log(extendedTriangle.getArea());
extendedTriangle.describe();

class Cat {
  constructor(name, breed) {
    this.name = name;
    this.breed = breed;
  }
  static meow() {
    console.log(this);
  }
}

const cat = new Cat('blue', 'Mol');

// Cat.meow();

//  GETTERS AND SETTERS

class Circle {
  static validation = new Set(['green', 'red', 'blue']);
  constructor(radius, color) {
    if (Circle.validation.has(color)) {
      this._color = color;
    } else {
      throw new Error('something went wrong');
    }

    this._radius = radius;
    this._color = color;
  }

  get circle() {
    return this._radius * 2;
  }

  set circle(values) {
    if (values <= 0 || values === '') {
      throw new Error('Radius can not be negative');
    }
    this._radius = values;
  }

  get color() {
    return this._color;
  }
  set color(newColor) {
    const allColors = ['green', 'red', 'blue'];

    if (!allColors.includes(newColor)) {
      throw new Error('does not much');
    }
    this._color = newColor;
  }
}

// const circle = new Circle(10);

// console.log(circle.circle);

class Animal {
  numberOfLegs = 4;
  skills = [];
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }
}

const dog = new Animal('cat', 'red');

console.log(dog);

class MyClass {
  #radius = 5;
  constructor(radius) {
    this.#radius = radius;
  }
}

const myClass = new MyClass(15);
console.log(myClass);

console.log(example.sing());
