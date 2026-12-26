let api = "https://jsonplaceholder.typicode.com/posts/1";
fetch(api)
    .then((response) => {
        return response.json();
    }).then((data) => {
        console.log(data);
    }).catch(() => {
        console.log("Error");
    })