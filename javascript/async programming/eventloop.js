console.log("Starting the event loop example...");

setTimeout(() => {
  Promise.resolve().then(() => {
    console.log("Promise inside timeout resolved");
  });
}, 0);

setTimeout(()=>{
    console.log("1st Timeout executed");
}, 0);

Promise.resolve().then(()=>{
    console.log("Promise resolved");
});




console.log("End of the event loop example.");