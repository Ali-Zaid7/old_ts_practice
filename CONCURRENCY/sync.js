"use strict";
// function washing (callback:any){
//     console.log("wahing started...");
//     setTimeout(() => {
//         console.log("washed!");callback()}
// ,3000)
// };
Object.defineProperty(exports, "__esModule", { value: true });
// function soaking (callack:any ){
//     console.log("soaking started...");
//     setTimeout(() => {
//         console.log('soaked!');callack
//     },2000)
// }
// function drying (){
//     console.log('drying started...');
//     setTimeout(() => {
//         console.log('Dried!');
//     },3000)
// }
// washing(() => {
//     soaking(() => {
//         drying();
//     });});
// simulate an airport system in which you wait 3 flights .You should be travel too quick
//Congrats thou achieved concurrency!
// interface CoffeeOrder {
//     customerName: string;
//     coffeeType: string;
//   }
//   class CoffeeShop {
//     private orders: CoffeeOrder[];
//   constructor() {
//       this.orders = [];
//     }
//     placeOrder(customerName: string, coffeeType: string, callback: (order: CoffeeOrder) => void) {
//       const order: CoffeeOrder = { customerName, coffeeType };
//       this.orders.push(order);
//       console.log(`Order placed for ${customerName}`);
//       setTimeout(() => {
//         callback(order);
//       }, 2000); // Simulate preparation time
//     }
//     serveOrder(order: CoffeeOrder) {
//       console.log(`Serving ${order.coffeeType} to ${order.customerName}`);
//     }
//   }
//   const coffeeShop = new CoffeeShop();
//   coffeeShop.placeOrder("John", "Latte", (order) => {
//     coffeeShop.serveOrder(order);
//   });
//   coffeeShop.placeOrder("Jane", "Cappuccino", (order) => {
//     coffeeShop.serveOrder(order);
//   });
//PROMISE
// function Flight1()  {
//   console.log('Are you ready flight1 is arriving soon');
//   return new Promise ((resolve,reject) => {
//   setTimeout( () => {
// resolve('Flight1 is reached!');
//   },5000);}
//   )};
// function Flight2 ( ) {
//   console.log('Flight2 should not be late ');
//   return new Promise ((resolve , reject) => {
//   setTimeout( () => {
//     resolve("flight2 is arrived!");
//   },4000);})
// };
// function Flight3 () {
//   console.log('Flight3 is coming soon..');
//   return new Promise ((resolve,reject) => {
//   setTimeout( () => {
//     resolve('Flight3 is reached!');
//   },6000);} )
// }
// Flight1()
//   .then((value) => {
//    return Flight2()
//   })
//   .then((value) => {
//     return Flight3()
//   })
// .catch( (value) => {
//   console.log(value);
//   console.log('I choose the flight___');
// })
// .finally(() => {
//   console.log("Must tight your seatbelts");
// });
// async function  Flight() {
//  const result1= await Flight1();
//  console.log(result1); 
//   const result2 = await Flight2();
//   console.log(result2);
//   const result3 = await Flight2();
//   console.log(result3);
// } ;
// Flight()
//Example 2
