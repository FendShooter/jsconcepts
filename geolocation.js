'use strict';

/* Async api but uses callback function */
const displayArea = document.querySelector('#displayArea');
const getPosition = (position) => {
  const {longitude, latitude} = position.coords;
  displayArea.textContent = `Long:${longitude} lat:${latitude}`;
  console.log(longitude);
  console.log(latitude);
};
const onError = (error) => {
  displayArea.textContent = error.message;
};
document.querySelector('#getLocation').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.watchPosition(getPosition, onError);
  }
});
