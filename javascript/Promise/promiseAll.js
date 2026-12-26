let p1 = Promise.resolve("resolved 1st promise");
let p2 = Promise.resolve("resolved 2nd promise");
let p3 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("resolved 3rd promise");
  }, 1000);
});

// Using Promise.all to wait for all promises to resolve. If any promise rejects, it will catch the error.
Promise.all([p1, p2, p3]).then((msg) => {
  console.log(msg);
}).catch((err) => {
  console.error("Error:", err);
});
