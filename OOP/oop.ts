// const myCar = {
//     brand: "Toyota",
//     model: 'Corolla',
//     year:2024}
// console.log(myCar);

// type typeofCar = {
//     brand: string;
//     model: string;
//     year: number;
// }

// class Car implements typeofCar  {
//     brand = 'Toyota';
//     model = 'Corolla';
//     year = 2024;
// }
// console.log(Car);//[class Car]
// const newCar = new Car();
// console.log(newCar);//Car { brand: 'Toyota', model: 'Corolla', year: 2024 }

// interface myCarType {
//     brand: string,
//     model: string,
//     year: number}
// class myCar implements myCarType  {
//     model = 'Toyota'
//     brand = 'Corolla'
//     year = 2024}
//     const car = new myCar();
//     console.log(car);


// const myCar = {
//     brand: "Toyota",
//     model: "Corolla",
//     year: 2024,

//      displayDetail: function() {
// console.log(`Car: ${myCar.brand}, model: ${myCar.model} and Year ${myCar.year}`);
//     }}
//     console.log(myCar);
//     myCar.displayDetail();



// interface CarInterface  {
//     private brand: string
//     protected model: string//code crashed
//     public year: number
//     public displayDetail: ()=>void
// }
// class Car implements CarInterface { //code crashed!
//     private brand ='Toyota'
//     protected model ='Corolla'
//     public year=2024
//     public displayDetail() {
//         console.log(`Car: ${this.brand} ${this.model} and Year ${2024}`);
//     }
// }
// const myCar = new Car();
// myCar.displayDetail()

// abstract class CarDesign {
//     private brand:string = 'Toyota';
//     protected model:string = 'Corolla';
//     year:number = 2024;
//     abstract displayDetail():void;
// }
// class Car extends CarDesign {
//    public displayDetail() {
//     console.log(`Car ${this.model} Toyota and Year ${this.year}`);
//    }
// }
// const myCar = new Car();
// myCar.displayDetail();

// class Animal {
// name:string = 'Bunny'
// constructor(name:string) {this.name;}
// makeSound() {
//     console.log(this.name);//Animal sound!)
// }}
// class Dog extends Animal {
//     breed:string = "Golden Retriever"
//     name:string = "Pilla"
// }

// const myDog = new Dog("Duny");
// console.log(myDog.breed);
// console.log(myDog.name);


// class Animal {
//     name:string;
//     constructor(name:string) {
// this.name=name
//     }
//         makeSound() {console.log('Animal Sound!');}}
//         class Dog extends Animal {breed:string ;
//             constructor (name:string,breed:string){
//                 super(name);
//                 this.breed = breed;
//             }
//         }
//         const myDog = new Dog('Buddy','Golden Retriever');
//         console.log(myDog);//Dog { name: 'Buddy', breed: 'Golden Retiever' }
//         console.log(myDog.breed);//Golden Retiever
//         myDog.makeSound();//Animal Sound!


// class Animal {
//     name:string = "buddy";
//     makeSound () {
//         console.log('Animal Sound!');
//     }}

//     class Dog extends Animal {
//         breed:string = 'Golden Retriever!' }
// const myDog = new Dog();
// myDog.makeSound()//Animal Sound!
// console.log(myDog);//Dog { name: 'buddy', breed: 'Golden Retriever!' }



// class MathUtils {
//     static pi:number = 3.141;
//     static calculateArea (radius:number) {
//         return this.pi*radius*radius;}}
//         console.log(MathUtils.calculateArea(2));//12.564


// class Person {
//     name :string;
//     age:number;

//     constructor(name:string , age:number) {
//  this.name = name;
//  this.age = age;
//     }
//     greet() {
//     console.log(`Hello my name is ${this.name} and I am ${this.age} old`);
// }}
// let prinavt = new  Person('Ali',14);
// prinavt.greet();//Hello my name is Ali and I am 14 old





// class BankAccount {
//     private balance:number;
//     constructor(initialBalance:number) {
//         this.balance = initialBalance;
//     }

// deposit(amount:number){ this.balance += amount;
// }

// withdraw (amount:number) {
// //     if (amount <= this.balance) {this.balance -=amount;}
//     else{console.log('Insufficient Balance');}}
//     getBalance() {
//         return this.balance ;
//     }}

//     const account = new BankAccount(100);
//     //account.deposit(40);
//     //console.log(account.getBalance());
//     account.withdraw(30);
//     console.log(account.getBalance());

// class BankAccount {
//     private balance:number ;
//     constructor(initialBalance:number){
//         this.balance = initialBalance;
//     }

//     deposit(amount:number) {this.balance += amount}
// withdraw(amount:number) {
//     if(amount <= this.balance) {this.balance -= amount;}
//     else{console.log('Insufficient Balance!');
// }
// }
// getBalance() {
//     return this.balance;
// }}
//  const account = new BankAccount(100);
// account.deposit(120)
// console.log(account.getBalance());
// account.withdraw(120);




// class Animal {
//     name:string;
//     constructor(name:string) {
//         this.name = name;}
//         makeSound() {console.log('Animal Sound!');}}
    
//         class Dog extends Animal {
//         breed:string;
//         constructor(name:string,breed:string) {
//             super(name);
//             this.breed=breed;
//         }
//     makeSound() {
//         console.log('Woof! Woof!');
//     }}
//     const myDog = new Dog('Buddy' , 'Golden Retriever');
//     myDog.makeSound();//Woof! Woof!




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
// const shapes:Shape[] = [new Circle(), new Square()];
// shapes.forEach( shape => shape.draw())
//Output:              Drawing a circle
//                     Drawing a square



// abstract class Employee {
//     name : string;
//     constructor(name:string) {
//         this.name = name
//     }
//     abstract CalculateSalery():number;
// }
//     class FullTimeEmployee extends Employee {
//         salary:number;
//         constructor(name:string , salary:number) {
//             super(name);
//             this.salary = salary;
//         }
//         CalculateSalery() {
//             return this.salary;`            `
//         }
//     }
    // const john = new FullTimeEmployee('John',5000);
    // console.log(john.CalculateSalery());//Output:5000



// class Person {
//     private _name: string;
//     constructor(name:string) {
//           this._name = name;
//     }
//     //Getter for name
//     get name():string {
//         return this._name;
//     }
// //Setter for name
// set name(newName:string) {
// if(newName.length > 0) {
//     this._name = newName;}
//     else{ console.error('Name cannot be empty');
// }
// }}
// const person = new Person('Alice');
// console.log(person.name);//Alice
// person.name ="Bob";
// console.log(person.name);//Bob
// person.name = '';//Name cannot be empty

// console.log(this);
// Window object(in browser)






// const Car = {
//     brand: 'Toyota',
//     getBrand() {console.log(this.brand);}
// }
// Car.getBrand();






// class Car  {
//     brand: string;
//     constructor(brand:string)  {this.brand = brand;}
// }
// const myCar = new Car('Tovota');
// console.log(myCar.brand);




// abstract class CarDesign {
//     private brand:string = 'Toyota';
//     protected model:string = 'Corolla';
//     year:number = 2024;
// abstract displayDetail():void;
// }

// class Car extends CarDesign {
//     public displayDetail() {
//         console.log(`Car : Toyota ${this.model}, Year ${this.year}`);
//     }}

//     const myCar = new Car();
//     myCar.displayDetail();








// class Animal {
//     name:string = 'Buddy'
//     constructor(name:string) {this.name =name}
//     makeSound() {console.log('Animal Sound');}
// }
// const myAnimal = new Animal('gey');
// myAnimal.makeSound();//Animal Sound
// console.log(myAnimal);//Animal { name: 'gey' }





// class Animal {
//     name:string
//     constructor(name:string) {this.name = name;}
//     makeSound() {console.log(this.name);}
// }
// class Dog extends Animal {
//     breed:string = 'Golden Retriever'}

//     const myDog = new Dog('Buddy');//Buddy
//     myDog.makeSound()



// abstract class Employee {
//     name:string;
//     constructor(name:string) {
//         this.name = name;
//     }
//     abstract calculateSalary():number;
// }
// class FullTimeEmployee extends Employee {
//     salary:number;
//     constructor(name:string , salary:number) {
//         super(name)
//         this.salary = salary;
//     }
//     calculateSalary() {
//         return this.salary;
//     }
// }
// const John = new FullTimeEmployee('joen' , 4000)
// console.log(John.calculateSalary());







// interface CarInterface {
//     brand:string
//     model:string
//     year:number
// displayDetail:() =>void}

// class Car  {
//     public brand: string = 'Toyota'
//     private model: string = 'Corolla'
//     protected year: number = 2024
//     displayDetail() {
//         console.log(`Car brand:${this.brand}, model:${this.model} and Year ${2024}`);
//     }}//Car brand:Toyota, model:Corolla and Year 2024
// const myCar = new Car();
// myCar.displayDetail();





 abstract class CarDesign {
    private brand:string = 'Toyota';
    protected model:string = 'Crolla';
    year :number = 2023
    abstract displayDetail():void 
}
class Car extends CarDesign {
    public displayDetail() {
        console.log(`Car brand:Toyota, model:${this.model} and Year ${2024}`);
    }
}
const myCar = new Car();
myCar.displayDetail()