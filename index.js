'use strict';

const now = new Date();

console.log(now.getTime());

const d1 = new Date(1783215389357);

const date3 = Date.now();
console.log(date3);
const date = new Date('1983-03-21T02:30:45Z');

// Date string

const dateStr2 = new Date('2024-01-15'); // iso format YYYY-MM-DD
const dateStr = new Date('january 25, 2024');

console.log(dateStr);
console.log(dateStr2);

const bestDate = new Date('2026-12-25T00:00:00+00:00');

console.log(bestDate.getMonth() + 1);

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'April',
  'Mai',
  'June',
  'July',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

console.log(MONTHS[bestDate.getMonth()]);
const MS = {
  SECOND: 1_000,
  MINUTE: 1_000 * 60, // 60,000
  HOUR: 1_000 * 60 * 60, //3,600,000
  DAY: 1_000 * 60 * 60 * 24, // 86,400,000
};

//  ADDING DATE1
const today = new Date();
const realDate = new Date(today.getTime() + 7 * MS.DAY);

//  DIFFERENCE BETWEEN DATES

const start = new Date('2024-01-01');
const end = new Date('2024-12-31');

const diffMs = start - end;

const dateDiff = Math.floor(diffMs / MS.DAY);
console.log(dateDiff);

function calculatingAge(birthday) {
  const today = new Date();
  const userDay = new Date(birthday);
  const ageMs = today - userDay;
  const diffDate = Math.floor(ageMs / MS.DAY / 365);
  console.log(diffDate);
}

calculatingAge('2000-03-21');

const formatter = new Intl.DateTimeFormat();

console.log(formatter.format(new Date('2026-03-15')));
console.log(formatter.format(Date.now()));
{
  const usFt = new Intl.DateTimeFormat('en-US');
  const ukFt = new Intl.DateTimeFormat('en-GB');
  const deFt = new Intl.DateTimeFormat('de-DE');
  const jpFt = new Intl.DateTimeFormat('ja-JP');
}

{
  // const date = new Date('2026-03-15T14:30:45Z');
  const date = new Date('1983-03-21T05:30:45Z');
  const fmt = new Intl.DateTimeFormat('en-US', {dateStyle: 'long'});
  console.log(fmt.format(date));
}
{
  const date = new Date('1983-03-21T05:30:45Z');
  const tmFmt = new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
  });
  console.log('here', tmFmt.formatToParts(10, 'week'));
  console.log(tmFmt.format(date));
}

{
  // const timeZone = 'America/NEW_YORK';
  const timeZone = 'Africa/Accra';
  const formatter = (local, options) => (dates) =>
    Intl.DateTimeFormat(local, options).format(dates);
  const myDate = formatter('en-US', {
    dateStyle: 'full',
    timeStyle: 'full',
    timeZone,
  });

  console.log('new example', myDate(date));
}

//  Relative  Time format

{
  const rtf = new Intl.RelativeTimeFormat('en-US', {
    style: 'long',
    numeric: 'auto',
  });
  console.log(rtf.format(8, 'months'));
  console.log(rtf.formatToParts(12, 'months'));
}
{
  const locales = navigator.languages;
  console.log(locales);
}

// Best Practice

{
  const dateFormat = new Intl.DateTimeFormat('en-US', {dateStyle: 'full'});

  function formatDateGood(date) {
    return dateFormat.format(date); // Fast;
  }
}

{
  const plain = Temporal.PlainDate.from('1983-03-21');
  const nextWeek = plain.add({days: 3});
  console.log(nextWeek);
}
