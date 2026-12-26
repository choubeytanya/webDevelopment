function promise() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        let success=Math.random() > 0.5;
        if (success) {
            resolve("Promise resolved!");
        } else {
            reject("Promise rejected!");
        }
    }, 1000);
})
}

promise().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.error(err);
}).finally(()=>{
    console.log("Promise has been settled (either resolved or rejected).");
})