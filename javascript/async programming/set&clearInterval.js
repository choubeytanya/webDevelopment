//setInterval and clearInterval are used to execute a function repeatedly after a specified interval of time.

let count=0;

let setIntervalId = setInterval(() => { 
    if (count === 15) {
      clearInterval(setIntervalId);
    }
    else {
        console.log(`Interval executed ${count} times`);
    }
    count++;
}, 1000);

