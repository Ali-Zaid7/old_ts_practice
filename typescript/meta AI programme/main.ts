
// const num = (digit:number) => {
//     if(digit%2 === 0){
//         console.log("EVEN");
//     }
//     else{
//         console.log("ODD");
//     }
// }

// import { lookupService } from "dns";
// import { Z_FIXED } from "zlib";


// num(6);

// loops 
// in tsc loops are usedto execute a block of code repeatedly for specified number of times


    //  for loop                             while loop                     do-while loop         repeat loop(hypo)


    //  used: when the number          when the number of iteration   whwn the loop used to     whwn the number of 
    //  of iteration is fixed          is'nt fixed                    execute at least once     iteration is fixed

    //  need:to execute a block        to execute a block of code     the condition is checked  similar to for loop
    //  of code for each iterartion    for each iteration             after fist iteraton

    //  pattern: 
    //  for(initialization;            while(condition)               do(code to be executed)   repeat(n) {code to 
    //     Condition;  increment)      {code to be executed}          while{condition}          be execuetd}
    //     {code to be executed}

let i = 0;
while(i<5);
{console.log(i);i++;}