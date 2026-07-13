'use strict';
/* Browser Api: get User media , async and uses promise */

document.querySelector('#getLocation').addEventListener('click', async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
    });
    const video = document.querySelector('#video');
    video.srcObject = stream;
  } catch (error) {
    console.log(error.message);
  }
});
//  checks for available media
navigator.mediaDevices
  .enumerateDevices()
  .then((devices) => console.log(devices))
  .catch((err) => console.log(err));
