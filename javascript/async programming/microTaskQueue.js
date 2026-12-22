//microtask queue follows FIFO i.e (first in first out) order.
Promise.resolve().then(() => {
    console.log("1st Promise resolved");
});

Promise.resolve().then(() => {
  console.log("2nd Promise resolved");
});

console.log("End of the microtask queue example.");