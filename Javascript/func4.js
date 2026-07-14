/*function multipliar(multipliarValue){
    let retFun = function multiply(value){
        return multipliarValue * value;
    }
    return retFun;
}

let double = multipliar(2);
let triple = multipliar(3);

console.log(double(40));
console.log(triple(40));*/

function createLogger(module){
    let logger = function log(msg){
        console.log(`${module}: ${msg}`)
    }
    return logger;
}


let loginLogger = createLogger("LoginPage");

let paymentLogger = createLogger();