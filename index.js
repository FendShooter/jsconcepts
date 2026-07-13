'use strict';
const largeArray = Array.from({length: 10000}, (_, i) => {
  return Math.floor(Math.random() * 1000);
});

const arrayForNativeSort = [...largeArray];

performance.mark('nativeSortStart');
arrayForNativeSort.sort((a, b) => b - a);
performance.mark('nativeSortEnd');

performance.measure('final measure', 'nativeSortStart', 'nativeSortEnd');

const duration = performance.getEntriesByName('final measure')[0].duration;

console.log(duration);

/* performance.getEntries() monitor all the resources (link,image, script) that the page loads */

performance.getEntries();

/* performance.getEntriesByType() monitor all the resources by type that the page loaded */
// console.log(performance.getEntriesByType('resource'));

window.addEventListener('load', () => {
  performance
    .getEntriesByType('resource')
    .forEach((entry) => console.log(entry));
});
