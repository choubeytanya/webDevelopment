//macrotask queue
setTimeout(()=>{
    console.log("1st Timeout executed");
},400);

setTimeout(() => {
  console.log("2nd Timeout executed");
}, 200);

setTimeout(() => {
  console.log("3rd Timeout executed");
}, 200);
