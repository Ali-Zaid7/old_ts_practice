// interface Container<T> {value:T;}
// const stringContainer: Container<string> = {value : 'hello'};
// const numberContainer: Container<number> = {value: 87};
// const booleanContiner: Container<boolean> = {value: true};


//Generic class

// class GenericClass<T> {
//     private value:T ;
//     constructor(value:T) {this.value}
//     getValue():T {
// return this.value = this.value;
//     }
// }
// const stringInstance = new GenericClass<string> ('gsi');
// const numberInstance = new GenericClass<number> (75);
// const booleanInstance = new GenericClass<boolean> (true);


//Example 3: Generic Function with Constraints
// function identity<T extends string|number>(arg:T):T {
//     return arg;}
//     const stringInstance = identity<string> ('gren');
//     const numberInstance = identity<number> (76)



// Example 4: Generic Function with Multiple Type Parameters

// function pair<T,U> (first:T , second:U) :[T,U] {
//     return [first , second]}
//     const result1 =  pair<string,number> ('ghs',78)

//Example 5: Generic Type Alias

// type Generictype <T> = {value:T}
// const stringInstance: Generictype<string> = {value: 'ghost'};
// const numberInstance: Generictype<number> = {value: 67}




//Example 6: Generic Function with Default Type Parameter

// function identity <T=string> (arg:T) {return arg;}
// const str = identity<string>('Hello');
// const numv = identity<number>(78);



//_Task 1: Implement a generic map function_
//Create a generic map function that takes an array of type T and a callback function
// that returns type U. The function should return an array of type U.

// function maps<T, U>(arr: T[], callback: (arg: T) => U): U[] {
//     // Implement the function
//   }
  




// // Example 7: Generic Interface with Multiple Type Parameters
// interface Pir <T,U,V>  {first:T , second:U ,third:V}
// // const pair:Pir<string,number,boolean> = {:'vori' , 76, true}//Error
// const pair:Pir<string,number,boolean> = {first:'vori' ,second: 76, third:true}


// _Task 2: Implement a generic filter function_
// Create a generic filter function that takes an array of type T and a predicate function
//  that returns a boolean. The function should return an array of type T.


// function filters<T>(arr: T[], predicate: (arg: T) => boolean): T[] {
//   // Implement the function
// }


// Example 8: Generic Class with Type Parameter Constraints


// class container <T extends string|number> {
//     private value:T;
//     constructor(value:T) {this.value = value;}
// }
// const str = new container<string> ('hello');
// const numv = new container<number> (67)

 //Generics is the creation of function , classes and interface
//  that can work with any given data type  while ensuring type safety. 

// T represents placeholder in ts

// function identity<t> (hello:t) {
//     return hello;
// }
// const numIdentity = identity<number>(6);
// const stringIdentity = identity<string>("hello");
// const string = identity(43);
// const num = identity('hello');

// interface cont<T> {
//     containe:T;
// };

// const vari: cont<number> = {containe: 45};
 

// interface Dog<m> {
//     breed:m
// }
// const dogi:Dog<string> ={ breed:'m' }

// function add<t> (a:t , b:t) {
//     return [a,b];
// }
// const numbers = add<number>(1,2);
// const str = add<string>("heelo" ,"world");
// console.log(str);
// console.log(numbers);

// Write generic functions that take multiple types.
// Learn how to call generic functions with different types.

// function returns<t> (a:t){
//     return returns;
// }
// const newstr = returns<any>("value");




// getData():t{
//     return this.data
// }
// setfata(data:t):void {
//   this.data=data;
// }
// }

//  const str = new Dathole<number>(122);
//  const num = new Dathole<string>('hh');



// class news<t> {
// data:t;

// constructor(data:t){
//     this.data=data;
// }
// getData():t {
//     return this.data
// }

// getdata(data:t):void {
//      this.data= data;
// }
// }
// const str = new news<number>(56);


// interface foxi<t> {
//     content:t
// }
// const Cari:foxi<string> = {content:"text"};



// Use extends in TypeScript/Java to constrain the types that can be passed.
// Create functions or classes that only work with specific types or types
//  with certain properties.

// function arg<T>(a:number,b:string):t {
//     return arg;
// }
// // arg(strin,78)//error
// arg(87,'hello');


// Create classes that only work with specific types or types
//  with certain properties.



// function get1stelemen<t>(arr:t[]):t {
//     return arr[0];
// }
// const newaray = get1stelemen<number>([6,7,7]);
// const neewaray = get1stelemen<any>(['str' , 4])

// Write a function called swap that takes two values of different types and 
// returns them as a tuple with their positions swapped.

function swap<a,b>(a:x,b:y):[a,b ] {
return (a,b)
}