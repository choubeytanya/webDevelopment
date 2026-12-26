let success=false;

let promise= new Promise ((resolve,reject)=>{
    if (success){
        resolve("Promise is resolved successfully");
    }
    else{
        reject("Promise is rejected");
    }
})

promise
.then((msg)=>{
    console.log(msg);
}).catch((err)=>{
    console.log(err);
})