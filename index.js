'use strict';
/*  Create Intersection Observer */
let firstTimeEnter;
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        firstTimeEnter = Date.now();
      } else if (firstTimeEnter) {
        const duration = Date.now() - firstTimeEnter;
        console.log(`${duration}ms`);
        firstTimeEnter = undefined;
      }
    });
  },

  {threshold: [0.25]},
);

const box = document.querySelector('.box');

observer.observe(box);

// const observer = new IntersectionObserver((entries) => {}, {
//   threshold: [0, 0.25, 0.5, 0.75, 1],
// threshold can be single value or an array [0,0.25,0.5,.75,.1]
// });

// some everything
