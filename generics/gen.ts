// Understanding Generics in TypeScript

// Generics in TypeScript allow you to create reusable and flexible functions, classes,
//  and interfaces that can work with multiple types. This concept is essential in
//   programming because it enables you to write code that is:


// function identity<T>(arg: T): T {
//     return arg;
//   }
  
//   // Using the generic function with different types
//   const result1 = identity<string>("hello"); // string
//   const result2 = identity<number>(42); // number
//   console.log(result1 );//hello
//   console.log(result2);//42


// interface Container<T> {
//     value: T;
//   }
  
//   const stringContainer: Container<string> = { value: "hello" };
//   const numberContainer: Container<number> = { value: 42 };
//   console.log(stringContainer);

// interface Container <T> {
//     value:T;
// }
// const stringContainer: Container<string> ={ value: 'Hello'};
// const numberContainer: Container<number> = {value: 76};
  
  

// class GenericClass<T> {
//     private value: T;
  
//     constructor(value: T) {
//       this.value = value;
//     }
  
//     getValue(): T {
//       return this.value;
//     }
//   }
  
//   const stringInstance = new GenericClass<string>("hello");
//   const numberInstance = new GenericClass<number>(42);
  
  

// class GenericClass <t> {
//     value :t;
// constructor(value:t) {
//     this.value = value;
// }
// getValue() :t {return this.value}}
// const stringInstance = new GenericClass<string> ('Kello');
// const numberInstance = new GenericClass <number> (65);
  

// function identity <T extends string|number|boolean>(arg:T) :T {
//     return arg ;}
//     const result1 = identity<string>('Hello');
//     const result2 = identity<number>(67)
//     const result3 = identity<boolean> (true)
    



// function pair <T,U> (first:T , second:U) :[T,U] {
// return [first ,second]
// } 
// const result1 = pair<string ,number> ('hello',65);
// const result2 = pair<boolean, number> (true ,89);
// const result3 = pair<string,boolean> ("ghost" , false)




// type GenericType <m> = {value:m} ;
// const stringtype : GenericType<string> = {value : 'hello'}
// const numbertype :GenericType<number> = {value :76};



// //Example 6: Generic Function with Default Type Parameter
// function identity<T = string> (arg:T) {return arg;}
// const result1 =  identity<string> ('ghost');
// const result2 = identity<number> (87);
// const result3 = identity<boolean> (true);
  

class GenericBase<T> {
    private value: T; 
    constructor(value: T) {
      this.value = value;
    }
    getValue(): T {
      return this.value;
    }}
  class StringBase extends GenericBase<string> {// String-specific methods can be added here
  }
   class NumberBase extends GenericBase<number> {
    // Number-specific methods can be added here
  }
  


// // _Task 1: Implement a generic map function_
// Create a generic map function that takes an array of type T and a callback function 
// that returns type U. The function should return an array of type U.

