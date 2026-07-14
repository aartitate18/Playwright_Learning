import {valueOfPI,multi} from "./func1.js";

let radius=12;
let areaOfCircle=multi(valueOfPI,multi(radius,radius));
console.log(areaOfCircle);

let printerName=function printerName(){
    console.log("Aarti");

}

let pr = printerName;
pr();
