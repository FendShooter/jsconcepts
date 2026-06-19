'use strict';

const user = {
  name: 'John',
  age: 32,
  address: {
    city: 'Bronx',
  },
  // greet() {
  //   console.log('name');
  // },
};

user.greet?.();

let loggInUser = {taco: 'yes'};

console.log((loggInUser &&= {...loggInUser, color: 'pink'}));

function createButtons() {
  const buttons = [];
  for (var i = 0; i <= 3; i++) {
    buttons.push(function () {
      console.log(`Button ${i} clicked`);
    });
  }
  return buttons;
}

const [btn1, btn2, btn3] = createButtons();

btn1();
btn2();
btn3();
