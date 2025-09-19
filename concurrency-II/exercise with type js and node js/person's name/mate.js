"use strict";
let personname = "";
personname = prompt('What is your name?') || '';
let lowercase = personname.toLowerCase();
let uppercase = personname.toUpperCase();
let tiltecase = personname.split('').map(word => word.charAt(0).toUpperCase() + word.slice().
    toLowerCase()).join('');
if (personname !== null && personname !== '') {
    alert(`Hello ${personname},  Here are your name in:
        LowerCase: ${lowercase} 
        UpperCase: ${uppercase}
        TitleCase: ${tiltecase}`);
}
else {
    alert(`Please fiil your name!`);
}
