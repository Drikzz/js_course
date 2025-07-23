import dayjs from 'https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm';

// 15g, able to rename the default export from the 15.js 
import isSatSun from './15f.js';

// date today
const today = dayjs();

// 15a
const monthWithDate = today.add(5, 'day').format('<MMMM> <D>');
console.log(monthWithDate);

// 15b
const monthAfter = today.add(1, 'M').format('<MMMM> <D>');
console.log(monthAfter);

// 15c
const monthBefore = today.subtract(1, 'M').format('<MMMM> <D>');
console.log(monthBefore);

// 15d
const dayOfWeek = today.format('<dddd>');
console.log(dayOfWeek);

// 15g
isSatSun(today.add(4, 'days'));
isSatSun(today.add(5, 'days'));
isSatSun(today.add(3, 'y').add(5, 'M'));