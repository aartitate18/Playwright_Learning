//what is array?

let ar = [10,20,30,40];
//         0  1  2  3
//console.log[ar[10]];
/*
for(let k of ar){
    console.log(k);
}
*/

//ar.splice(2,1,12);//replace
ar.splice(3,1);//it will delete 1 value at place 3
console.table(ar);

/*
ar.push(45);//[10,20,30,40,45]
ar.unshift(34);//3,10,20,30,40,45]
ar.pop();
ar.unshift(12);
ar.push(78);
ar.shift();
ar.pop();
//nsole.log(ar);
console.table(ar);

//array index entity

//push - add value to the last
//pop -remove last value
//unshift - add value to the start
//shift - remove data from start*/