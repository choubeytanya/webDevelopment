// async function fetchdata() {
//   let fd = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//   let data = await fd.json();
//   console.log(data);
// }
// fetchdata();

async function newdata() {
    try {

        let fd = await fetch("https://typicode.com/posts/1");
        let data = await fd.json();
        console.log(data);
    }
    catch {
        console.log("Error");
    }
}
newdata();