let p1= Promise.resolve("resolved 1st promise");
let p2= Promise.reject("rejected 2nd promise");
let p3= new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("resolved 3rd promise");
    },1000);
})

Promise.allSettled([p1,p2,p3]).then((msg)=>{
    console.log(msg);
});
