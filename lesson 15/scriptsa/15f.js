// 15e
export function isWeekend(date) {  
  if (date.format('<dddd>') === '<Saturday>' || date.format('<dddd>') === '<Sunday>') {
    const dateGiven = date.format('M/D/YYYY');
    const weekend = date.format('dddd');
    console.log(`The date: ${dateGiven} is a ${weekend}! YEHEY`);
  } else {
    const dateGiven = date.format('M/D/YYYY');
    const weekend = date.format('dddd');
    console.log(`The date: ${dateGiven} is a ${weekend}! Not a weekend :(`);    
  }
}

// 15g, export default to allow and exclude the curly braces
export default isWeekend;