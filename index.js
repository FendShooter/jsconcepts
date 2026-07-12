'use strict';
const btn = document.getElementById('btn');

const toggleTheme = () => {
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'light');
    document.body.classList.remove('dark-mode');
  } else {
    localStorage.setItem('theme', 'dark');
    document.body.classList.add('dark-mode');
  }
};
const applyTheme = () => {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
};

btn.addEventListener('click', toggleTheme);

const textArea = document.getElementById('noteInput');
const saveBtn = document.getElementById('saveNote');
const list = document.getElementById('list');
function loadNotes() {
  // list.innerHTML = ``;
  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  for (const note of notes) {
    const noteElm = document.createElement('li');
    noteElm.textContent = note;
    list.appendChild(noteElm);
  }
}

// loadNotes();
saveBtn.addEventListener('click', () => {
  const userText = textArea.value.trim();
  const notes = [];
  if (localStorage.getItem('notes') === null) {
    notes.push(userText);
    localStorage.setItem('notes', JSON.stringify(notes));
  } else {
    const notes = JSON.parse(localStorage.getItem('notes'));
    const clone = [...notes, userText];
    localStorage.setItem('notes', JSON.stringify(clone));
  }
  loadNotes();
  textArea.value = ``;
});

window.addEventListener('storage', (e) => {
  if (e.key === 'theme') {
    applyTheme();
  }
});
applyTheme();
// console.log(navigation);
// console.log(navigator);

let counter = 0;
function Anim() {
  if (counter <= 2) {
    saveBtn.style.transform = `scale(${counter})`;
    counter += 0.02;
  } else {
    counter = 0;
  }
  requestAnimationFrame(Anim);
}

// requestAnimationFrame(Anim);

const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnHistory = document.getElementById('btnHistory');
// const viewHistory = document.getElementById('viewHistory');
const historySection = document.querySelector('.history-section');
const viewHistory = document.querySelector('#viewHistory');

const timeFormatter = new Intl.RelativeTimeFormat('en-US', {
  style: 'long',
  numeric: 'auto',
});
// const timeFormatter = new Intl.DateTimeFormat('en-US', {
//   timeStyle: 'short',
//   dateStyle: 'short',
// });

let userData = [];
btnSearch.addEventListener('click', (e) => {
  const date = new Date();
  const value = searchInput.value.trim();
  const userInput = new Map();
  userInput.set('id', crypto.randomUUID());

  userInput.set('value', value);
  userInput.set('date', date);

  // userInput.set('id', crypto.randomUUID());

  // userInput.set('value', value);
  // userInput.set('date', date);
  // const userInput = {
  //   id: crypto.randomUUID(),
  //   date,
  //   value,
  // };
  console.log(userInput);
  saveToSession(userInput);
  searchInput.value = '';
});
function saveToSession(userInput) {
  const userData = JSON.parse(sessionStorage.getItem('search')) || [];
  userData.push(Object.fromEntries(userInput));
  sessionStorage.setItem('search', JSON.stringify(userData));
}
const getTime = (date) => {
  const now = new Date();
  const old = new Date(date);
  let res = (now.getTime() - old.getTime()) / (1000 * 60);
  res = Math.floor(Math.abs(res));
  const hour = res / 60;

  return res > 59
    ? `H:${Math.floor(hour)} m:${res % 60}`
    : `${res % 60} min ago`;
};

function getUserSearchHistory() {
  const userData = JSON.parse(sessionStorage.getItem('search')) || [];
  if (sessionStorage.getItem('search') !== null) {
    historySection.classList.remove('history-section');
    historySection.classList.add('history-section_vis');

    for (const {value, date, id} of userData) {
      viewHistory.innerHTML += ``;
      const liElem = document.createElement('li');
      const spanElem = document.createElement('span');
      let htmlConst = `<li data-id=${id}>${value} <span>${getTime(date)}</span></li>`;
      viewHistory.innerHTML += htmlConst;
    }
  } else {
    throw new Error('no Search Found');
  }
}

btnHistory.addEventListener('click', getUserSearchHistory);
