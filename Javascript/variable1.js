/*/implicit global - globle    a 0
//var global+function         b 1
//let variable - block scope  c 2
//const - block scope         d 3


a=0

{
   var b=1
   const c=2
   console.log(a)
   console.log(b)
   console.log(c)
}


{
   console.log(a)
   console.log(b)
   console.log(c)
}
*/

/*Hoisting
var,let,const and functions are auomatically move to the top
implicite global don't

console.log(a);
var a=10;
var a=20; 



let a=30;
{
      let a=40;
}
{
      let a=50;
}
console.log(a);*/

