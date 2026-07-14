function add(a,b)
{
    let c = a+b;
    return c;
}

function sub(a,b)
{
    let c=b-a;
    return c;
}

export function multi(a,b)
{
    let c = a*b;
    return c;
}

function div(a,b)
{
    let c = b/a;
    return c;
}

 
let sum = add(10,30);
let sub1= sub(10,30);
let mul= multi(10,30);

console.log(sum);
console.log(sub1);
console.log(mul);

export let valueOfPI=3.14;
