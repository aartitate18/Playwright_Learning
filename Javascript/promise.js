//what is promise?
//they gave you surity that i will return you some status
//pending,fullfilled(resolver),rejected

const promise1 = new Promise((resolve,reject)=>{
    reject("i am rejected");
});

//fullfilled -> then
//rejected -> catch

promise1.then((msg)=>{
    console.log("Then ->", msg);
}).catch((msg)=>{
    console.log("Catch ->", msg);
});