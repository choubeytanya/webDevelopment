//setTimeout and clearTimeout are used to execute a function after a specified delay of time. setTimeout is used to schedule a function to be executed after a certain amount of time, while clearTimeout is used to cancel the execution of a scheduled function.

console.log("here we are going to see how setTimeout and clearTimeout works in javascript");

let timeoutId = setTimeout(() => {
    console.log("1st Timeout executed");
}, 200);
clearTimeout(timeoutId);

setTimeout(() => {
  console.log("2nd Timeout executed");
}, 1000);