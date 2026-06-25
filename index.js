'use strict';
const button = document.querySelector('button');
// Debouncing: is a technic ti limit the rate a which a function is executed/called

//  Debounce

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const bounceSearch = debounce((event) => {
  console.log(performance.now());
  const target = event.target.value;
  console.log(target);
}, 5000);
document.querySelector('#text-box').addEventListener('input', bounceSearch);

function getDebounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, ...args);
    }, delay);
  };
}

function throttle(fn, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

function createCycle(objA, objB) {
  objA.ref = 32;
  objB.ref = 63;
  return {
    A: objA,
    B: objB,
  };
}

const cycle = createCycle({sal: 100}, {sal: 200});
console.log(cycle);

// cycle.A = null;
delete cycle.A;
console.log(cycle);

class Counter {
  current = 1;
  next() {
    return this.current++;
  }
}

const counter = new Counter();
counter.next();

let clickCount = 0;
button.addEventListener('click', () => {
  // ++clickCount;
  // clickCount++;
  const result = clickCount++;
  console.log(result);
  console.log(clickCount);
  console.log(`Clicked ${clickCount} times`);
});

const result = Array.from('abcd', (x) => x.toUpperCase())
  .reverse()
  .join('')
  .split();

console.log(result);

// function parseAndCheck(data) {
//   const newArray = [];
//   data.map((elm) => {
//     if (Number.isNaN(elm)) {
//       throw new Error('Invalid Number');
//     }
//     // else if (typeof elem === 'string' || typeof elem === 'boolean') {
//     //   throw new Error('Invalid Number');
//     // }
//     return newArray.push(elm);
//   });
//   return newArray;
// }
// function parseAndCheck(data) {
//   const newArray = [];
//   for (let i = 0; i < data.length; i++) {
//     let elem = data[i];
//     if (Number.isNaN(elem)) {
//       throw new Error('Invalid Number');
//     } else if (typeof elem === 'string' || typeof elem === 'boolean') {
//       throw new Error('no string value');
//     }
//     newArray.push(elem);
//   }
//   return newArray;
// }
function parseAndCheck(data) {
  const newArray = [];
  for (const value of data) {
    if (Number.isNaN(value)) {
      throw new Error('Invalid Number');
    } else if (typeof value === 'string' || typeof value === 'boolean') {
      throw new Error('no string value');
    }
    newArray.push(value);
  }
  return newArray;
}
const valueNumber = [1, 2, 3, 4, 5];
console.log(parseAndCheck(valueNumber));

(function (value) {
  console.log(value);
})('value');

function idGenerator() {
  let count = 1;
  let random = Math.floor(Math.random() * 100 + 20);
  let randomHeight = Math.floor(Math.random() * 100 + 1);
  console.log(random);
  console.log(randomHeight);
  let elem = Array.from(
    {length: 10},
    () => `https://picsum.photos/${random}/${randomHeight}`,
  );
  console.log(elem);
  return () => {
    return count++;
  };
}

const nextId = idGenerator();

function hitter({name, age}, id) {
  let score = 0;
  let hit = 0;
  const btn = document.getElementById(id);
  console.log(id);
  btn.addEventListener('click', function () {
    if (id === 'btn1') {
      hit++;
      if (hit % 3 === 0) {
        score++;
        console.log({name, age, score, hit});
      }
    } else if (id === 'btn2') {
      hit += 12;
      if (hit % 9 === 0) {
        score += 20;
        console.log({name, age, score, hit});
      }
    }
  });
}

hitter({name: 'dkv', age: 32}, 'btn1');
hitter({name: 'mom', age: 52}, 'btn2');

function guessingGame() {
  const computerValue = Math.floor(Math.random() * 100);
  console.log(computerValue);
  return (userValue) => {
    if (userValue === computerValue) {
      return `you win`;
    } else if (userValue < computerValue) {
      return `${userValue} is top low`;
    } else if (userValue > computerValue) {
      return `${userValue} is top High`;
    }
  };
}

let game = guessingGame();

console.log(game(50));

function createAccount(pin, amount) {
  return {
    checkBalance(inputPin) {
      if (pin !== inputPin) return 'Invalid Pin';
      return amount;
    },
    deposit(inputPin, newAmount) {
      if (pin !== inputPin) return 'Invalid Pin';
      amount += newAmount;
      return `Successfully deposited ${newAmount}. Current balance: ${amount}.`;
    },

    withdraw(inputPin, withdrawalAmount) {
      if (pin !== inputPin) return 'Invalid Pin';
      if (withdrawalAmount > amount)
        return 'Withdrawal amount exceeds account balance. Transaction cancelled.';
      amount -= withdrawalAmount;
      return `Successfully withdrew ${withdrawalAmount}. Current balance: ${amount}.`;
    },

    changePin(oldPin, newPin) {
      if (oldPin !== pin) {
        throw new Error('Enter correct pin');
      }
      pin = newPin;
      return 'PIN successfully changed!';
    },
  };
}

let account = createAccount('1234', 7000);
console.log(account.checkBalance('1234'));
console.log(account.deposit('1234', 300));
console.log(account.withdraw('1234', 300));
console.log(account.withdraw('1234', 5000));
account.changePin('1234', '12345');
console.log(account.deposit('1234', 300));
// console.log(account.checkBalance('12345'));
