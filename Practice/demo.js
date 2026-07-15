//commit message
let expenses = [1000,2000,3000,4000,5000]

let sum=0

for (let i=0;i<expenses.length;i++)
{
    sum=sum+expenses[i];
}
console.log("Total expenses is"+sum)

var max=expenses[0];

for (let i=0;i<expenses.length;i++)
{
    if(max<expenses[i])
    {
        max=expenses[i];
    }
}
console.log("maximum number is"+max)

var min=expenses[0];
for (let i=0;i<expenses.length;i++)
{
    if(min>expenses[i])
    {
        min=expenses[i];
    }
}
console.log("minimum number is"+min)