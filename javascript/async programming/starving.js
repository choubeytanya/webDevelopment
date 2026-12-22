//starving in javascipt is a situation where a thread or process is perpetually denied access to resources it needs to make progress. This can happen in asynchronous programming when certain tasks are given higher priority or when resources are not allocated fairly among competing tasks.

console.log("Starting with starvation..");

setTimeout(() => {
  Promise.resolve().then(() => {
    console.log("Promise inside timeout resolved");
  });
}, 0);

setTimeout(() => {
  console.log("1st Timeout executed");
}, 0);

//here because of the promise chain, the event loop will keep executing the promise and never get to the timeout, causing starvation of the timeout task.
function promise() {
    Promise.resolve().then(promise)
}

promise();

console.log ("End of the starvation example.");