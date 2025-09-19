// function Washing () {
//     console.log('Washing started...');
//     return new Promise((resolve,reject) => {
//       setTimeout( () => {
//         resolve('Washed!');
//       },4000);
//     });
//   }
  
  
//   function soaking() {
//     console.log('SOaking started..');
//     return new Promise( (resolve,rejects) => {
//     setTimeout( () => resolve('Soaked!'),4000);
//     });
//   }
  
//   function drying() {
//     console.log('Drying started...'); 
//     return new Promise( (resolve ,rejects ) => {
//       setTimeout( () => {
//         resolve('Dried!');
//       } , 5000);
//     }) ;
  //}


// Washing()
// .then( (value) => {
//   console.log(value);
//   return soaking();
// }) 

// .then( (value) => {
//   console.log(value);
//   return drying();
// })

// .then((value) => {
//   console.log(value);
// }
// )

// .catch( (error) => {
//   console.log('Machine is stopped!');
// });


// async function WashingMachine() {
//    const result1 = await Washing();
//    console.log(result1);
//     const result2 = await soaking();
//     console.log(result2);
//   const result3=  await drying();
//   console.log(result3);
// }

//   WashingMachine();


  
// function washing (callback:any){
//     console.log("wahing started...");
//     setTimeout(() => {
//         console.log("washed!");callback()}
// ,3000)
// };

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

