let p1= new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("resolved 1st promise");
    },2000);
});

let p2=new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("resolved 2nd promise");
    },1000);
});
Promise.race([p1,p2]).then((msg)=>{
    console.log(msg);
});