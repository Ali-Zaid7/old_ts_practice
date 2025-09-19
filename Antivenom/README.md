```python
class Animal { 
    name: string; 
    constructor(name: string) { 
      this.name = name; 
    } 
    sound(): void { 
      console.log("The animal makes a sound."); 
    } 
  }
  
```
---


```python
class Animal { 
    name: string; 
    constructor(name: string) { 
      this.name = name; 
    } 
    sound(): void { 
      console.log("The animal makes a sound."); 
    } 
  }
  
  class Dog extends Animal { 
    breed: string; 
    constructor(name: string, breed: string) { 
      super(name); // Calls the Animal constructor 
      this.breed = breed; 
    } 
    sound(): void { 
      console.log("The dog barks."); 
    } 
  }
  const myAnimal = new Animal('Sheep');
  console.log(myAnimal.name);//Sheep
  myAnimal.sound();//The animal makes a sound.

```
---


```python

class Animal{
    name :string;
    constructor(name:string) {this.name = name;}
    sound() {console.log('The animal makes a sound');}
}

class Dog extends Animal {
    breed:string;
    constructor(name:string , breed:string){
        super(name);
        this.breed = breed;
    }
    sound() {console.log('The Dog barks');  }
}
const myAnimal = new Animal('Cathuoo');
console.log(myAnimal.name)//Cathuoo
myAnimal.sound();//The animal makes a sound
```
---


```python
class Shape {
    draw() {
        console.log('Drawing a shape');
    }}

    class Circle extends Shape {
        draw() {
            console.log('Drawing a circle');
        }}

        class Square extends Shape {
            draw() {
                console.log('Drawing a square');
            }}
const shapes:Shape[] = [new Circle(), new Square()];
shapes.forEach(x => x.draw())


```
---


```python
class Shape {
    draw() {
        console.log('Drawing a shape');
    }}

    class Circle extends Shape {
        draw() {
            console.log('Drawing a circle');
        }}

        class Square extends Shape {
            draw() {
                console.log('Drawing a square');
            }}
const shapes:Shape[] = [new Circle(), new Square()];
shapes.forEach(x => x.draw())


```
---


```python
class Shape {
    draw() {
        console.log('Drawing a shape');
    }}

    class Circle extends Shape {
        draw() {
            console.log('Drawing a circle');
        }}

        class Square extends Shape {
            draw() {
                console.log('Drawing a square');
            }}
const shapes:Shape[] = [new Circle(), new Square()];
shapes.forEach(x => x.draw())


```
---


```python
class Shape {
    draw() {
        console.log('Drawing a shape');
    }}

    class Circle extends Shape {
        draw() {
            console.log('Drawing a circle');
        }}

        class Square extends Shape {
            draw() {
                console.log('Drawing a square');
            }}
const shapes:Shape[] = [new Circle(), new Square()];
shapes.forEach(x => x.draw())


```
---


```python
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
```
---

