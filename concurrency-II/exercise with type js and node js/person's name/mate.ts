let personname:string = "";

personname = prompt('What is your name?')||'';


let lowercase:string = personname.toLowerCase()
let uppercase:string = personname.toUpperCase()
let tiltecase:string = personname.split('').map(word => word.charAt(0).toUpperCase() + word.slice().
toLowerCase()).join('')

if (personname !== null && personname !== ''){
    alert(`Hello ${personname},  Here are your name in:
        LowerCase: ${lowercase} 
        UpperCase: ${uppercase}
        TitleCase: ${tiltecase}`)
    }
    else{
        alert(`Please fiil your name!`)
    }


