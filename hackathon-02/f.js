"use strict";
// //HOISTING
// //To caling the variable ,function called Hoisting
// //Variable Hoisting
// console.log(c);
// let c:number = 6;//Output : undefined
// //function hoisting
// console.log(add(2,3));//5
// function add(a:number, b:number){return a+b}
// console.log(x);
// const x:number = 71;//undefined
// console.log(y(67));
// function y(a:number ,b:number){return a*b}//NaN
//Hoisting only occurs within the current scope. If a variable or function is declared 
//inside a block or function, it will only be hoisted to the top of that block or 
//function, not to the global scope.
//><---------------------------------><-----------------------------------><
// Binding :
// refers to the process of setting the this context for a function.
//1. Function Binding:
function foo() {
    console.log(this); // global object
}
foo(); //<ref *1> Object [global] {
//     global: [Circular *1],
//     clearImmediate: [Function: clearImmediate],
//     setImmediate: [Function: setImmediate] {
//       [Symbol(nodejs.util.promisify.custom)]: [Getter]
//     },
//     clearInterval: [Function: clearInterval],
//     clearTimeout: [Function: clearTimeout],
//     setInterval: [Function: setInterval],
//     setTimeout: [Function: setTimeout] {
//       [Symbol(nodejs.util.promisify.custom)]: [Getter]
//     },
//     queueMicrotask: [Function: queueMicrotask],
//     structuredClone: [Function: structuredClone],
//     atob: [Getter/Setter],
//     btoa: [Getter/Setter],
//     performance: [Getter/Setter],
//     fetch: [Function: fetch],
//     navigator: [Getter],
//     crypto: [Getter]
//   }
//1. Global Binding:
console.log(this);
