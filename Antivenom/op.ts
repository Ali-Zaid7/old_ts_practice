// class Animal { 
//     name: string; 
//     constructor(name: string) { 
//       this.name = name; 
//     } 
//     sound(): void { 
//       console.log("The animal makes a sound."); 
//     } 
//   }
  
//   class Dog extends Animal { 
//     breed: string; 
//     constructor(name: string, breed: string) { 
//       super(name); // Calls the Animal constructor 
//       this.breed = breed; 
//     } 
//     sound(): void { 
//       console.log("The dog barks."); 
//     } 
//   }
//   const myAnimal = new Animal('Sheep');
//   console.log(myAnimal.name);//Sheep
//   myAnimal.sound();//The animal makes a sound.

// class Animal{
//     name :string;
//     constructor(name:string) {this.name = name;}
//     sound() {console.log('The animal makes a sound');}
// }

// class Dog extends Animal {
//     breed:string;
//     constructor(name:string , breed:string){
//         super(name);
//         this.breed = breed;
//     }
//     sound() {console.log('The Dog barks');  }
// }
// const myAnimal = new Animal('Cathuoo');
// console.log(myAnimal.name)//Cathuoo
// myAnimal.sound();//The animal makes a sound


// class Shape {
//     draw() {
//         console.log('Drawing a shape');
//     }}

//     class Circle extends Shape {
//         draw() {
//             console.log('Drawing a circle');
//         }}

//         class Square extends Shape {
//             draw() {
//                 console.log('Drawing a square');
//             }}
// const shapes:Shape[] = [new Circle(), new Square()];
// shapes.forEach(x => x.draw())







// class Shape {
//     draw() {
//       console.log('Drawing a shape');
// }}
//   class Circle extends Shape {
//     draw() {
//       console.log('Drawing a circle');}
//     }
//   class Square extends Shape {
//     draw() { console.log('Drawing a square');}
// }
//    const shapes: Shape[] = [new Circle(), new Square()];
//   shapes.forEach(shape => {
//     shape.draw();
//   });
  




// class Animal {
//     name:string;
//     constructor(name:string) {this.name =name;}
//     sound() {console.log('The animal makes a sound');}}

// class Dog extends Animal {
//     breed:string;
//     constructor(name:string , breed:string) {
//         super(name);
//         this.breed = breed;}
//         sound() {console.log('The Dog is Barking');}}

// class Cat extends Animal {
//     color:string;
//     constructor(name:string , color:string) {
//         super(name);
//         this.color = color;}
//     sound() {console.log('The cat meows');}
//     }

//  const myAnimal = new Animal('Meevi');
// myAnimal.sound();




// class  Shape {
//     area():number {
//         throw new Error ('Must be implemented by subclass')
//     }}
// class Circle extends Shape {
//     radius:number;
//     constructor(radius:number){
//     super();
// this.radius = radius;}  
// area():number {
//     return Math.PI*this.radius**2;
// }}
// class Rectangle {
//     width:number;
//     height:number;
//     constructor(width:number , height:number) {
//         this.width = width;
//         this.height =height; }
//     area():number {
//         return this.width*this.height;
//     }}
//     const shape =new Shape();
//     shape.area();//[Function: area]
    



type myCartype {
    breed:string;
    model:string;
    year:number;
}

class myCar implements myCartype  {
    breed = 'Toyota'
    model= 'Corolla'
    year = 2024
}

console.log(myCar);//[class myCar]