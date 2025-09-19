
// // //Enums
// // Enums in TypeScript are a way to define a set of named values. They allow you to define a set of
// //  named constants, making your code more readable and maintainable.

// // enum Color {
// //     Red,
// //     Green, //VAlues ofenum
// //     Blue,
// // }

// //Used of Enums
// let color:Color = Color.Red;//console.log(color);
// //  let color:Color = Color.Green;console.log(color);
// //  let color:Color = Color.Blue;console.log(color);

// //- Using enum values in conditional statements:
// // if(color === Color.Green) {
// //     console.log('The Color is Green');
// // }


// //- Using enum values in loops:

// for (let color in Color) {console.log(color);}


// //

// enum Color {
//     Red = 'red',
//     Green = 'green', //VAlues ofenum
//     Blue = 'blue',
// }
// console.log(Color); //Output:{ Red: 'red', Green: 'green', Blue: 'blue' }


// Generics
//in TypeScript allow you to create reusable functions, classes, and interfaces
// that can work with multiple types, while still maintaining type safety.
//            Geneerics are a way to create reusable functions, classes, and interface
// that can work with multiple types, while still maintaining type safety.

// function identity<T> (arg:T):T {
//     return arg;
// }
// console.log(identity(8));
//In this example, T is a type parameter that can be replaced with any type.
// The identity function takes an argument of type T and returns a value of type T.

// let result1:string = identity<string> ('byy');
// let result2:number = identity<number> (34);
// console.log(result1);
// console.log(result2);

//Generics can also be used with classes and interfaces:


// class Container <T> { //The private keyword is an access modifier that restricts access to 
//     private value:T;//to the value property. It means that the value property can only be
// //accessed within the container class itself. and not from oursidethe class.
// //In other words:
// //- Inaccessible from outside the class (e.g., from other classes or functions)
// //- Accessible only within the class itself (e.g., from methods like getValue())

// constructor (value:T) {
//     this.value = value;

// }
// getValue():T {
//     return this.value ;
// }}
// let numberContainer = new Container<number> (42);
// console.log(numberContainer.getValue());
// //getValue: to access the contained value from outside the class, while still maintaining 
// //control over how it's accessed

// let stringContainer = new Container<string> ('hello');
// //In TypeScript (and JavaScript), the new keyword is used to create a new instance of a class.
// console.log(stringContainer.getValue());


// Properties:
// Properties are data members of a class/object that store values. They are essentially
// variables that are part of a class or object.

// class Person {
//     name: string = 'Ali' ;
//     age: number=32;
  
// //     greet(): void {
// //       console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
// //     }
// //   }
//   //In this example, greet is a method of the Person class that logs a message to the console.

// //INHERITANCE
//   //Inheritance in TypeScript is a mechanism where a new class (the subclass or derived class)
//   // can inherit properties and methods from an existing class (the superclass or base class). 

//   class Animal {
//     name: string; //Superclass(base class)
  
//     constructor(name: string) {
//       this.name = name;
//     }
  
//     sound(): void {
//       console.log("The animal makes a sound.");
//     }
//   }
  
//   class Dog extends Animal { //Sub class(Derived class) that extend animal
//     breed: string;
  
//     constructor(name: string, breed: string) {
//       super(name); // Calls the Animal constructor
//       this.breed = breed;
//     }
  
//     sound(): void {
//       console.log("The dog barks.");
//     }
//   }
  
