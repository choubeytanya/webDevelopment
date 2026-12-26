function fetchData() {
    return new Promise((resolve) => {
        // Simulate an asynchronous operation, such as fetching data from an API
        setTimeout(() => {
            resolve("Step 1: Fetched Data");
        }, 1000);
    });
}

function TransformData(data) {
return new Promise((resolve) => {
    // Simulate data transformation
    setTimeout(() => {
        resolve(`Step 2: Transformed Data: ${data}`);
    }, 1000);
});
}

function saveData(data) {
    return new Promise((resolve) => {
        // Simulate saving data to a database
        setTimeout(() => {
            resolve(`Step 3: Saved Data: ${data}`);
        }, 1000);
    });
}

fetchData()
    .then((data) => {
        console.log(data);
        return TransformData(data);
    })
    .then((transformedData) => {
        console.log(transformedData);
        return saveData(transformedData);
    })
    .then((savedData) => {
        console.log(savedData);
    })
    .catch((error) => {
        console.error("Error:", error);
    });