// function getUser(callback) {
//   setTimeout(() => {
//     console.log("1. User data fetched");

//     callback();
//   }, 1000);
// }

// function getOrders(callback) {
//   setTimeout(() => {
//     console.log("2. Orders fetched");

//     callback();
//   }, 1000);
// }

// function getPayment(callback) {
//   setTimeout(() => {
//     console.log("3. Payment completed");

//     callback();
//   }, 1000);
// }

// // Callback Hell
// getUser(() => {
//   getOrders(() => {
//     getPayment(() => {
//       console.log("4. All tasks completed!");
//     });
//   });
// });

//Alternate way

function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("1. User data fetched");
      resolve();
    }, 1000);
  });
}

function getOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("2. Orders fetched");
      resolve();
    }, 1000);
  });
}

function getPayment() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("3. Payment completed");
      resolve();
    }, 1000);
  });
}

getUser()
  .then(() => getOrders())
  .then(() => getPayment())
  .then(() => console.log("All tasks completed!"));
