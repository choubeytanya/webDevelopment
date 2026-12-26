let success=true;

function CheckPromise() {
    return new Promise((resolve, reject) => {
        if (success) {
            resolve({name:"tanya", age:25});
        } else {
            reject("Promise is rejected");
        }
    });
}

CheckPromise()
.then((msg)=>{
    console.log(msg);
})
.catch((err)=>{
    console.log(err);
})