'use strict';
const btn = document.querySelector('.btn');

async function getNotification() {
  const access = await Notification.requestPermission();
  if (access === 'granted') {
    const notification = new Notification('ny first notification', {
      body: 'here are new notification',
    });

    // notification.addEventListener('click', () => {
    //   console.log('first');
    // });
    notification.onerror = () => {
      console.log('close notification');
    };
  }
}
btn.addEventListener('click', getNotification);
