//Function is variable in javascript

let starPrinter = function starPrinter(content)
{
    console.log("************",content,"*********");
}

let hashPrinter = function (content)  //annonomus function
{
    console.log("##########",content,"##########")
}

let dollerPrinter = (content) =>
{
    console.log("$$$$$$$$$",content,"$$$$$$$$$")
}

function stylePrinter(a,b,printStyle)
{
         let c=a+b;
         printStyle(c);
}
let k=10;
let m=20;

stylePrinter(k,m,hashPrinter);
stylePrinter(k,m,starPrinter);
stylePrinter(k,m,dollerPrinter);