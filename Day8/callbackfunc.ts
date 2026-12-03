//callbackfunc - it is passsed as an argument to another func and ges executed later
/*
usefull when you want a func to execute only after antoher func completes
common in asynchrnous operations like API calls file handling
*/

//ex1

//functoin that takes callback func as an parameter
/* function greet(name:string,smg:(message:string)=>void)
{
    console.log(name)
    smg("hello")
}

//call back function
function showMsg(message:string)
{
    console.log(message)
}

//calling the func by pasing the callback func
greet("john", showMsg) */


//ex2

function sum (a:number,b:number, callback:(result:number)=>void)
{
    let result = a+b
    callback(result)
}

//callback func
function displayResult(result:number):void
{
    console.log(result)
}

sum(10,20,displayResult)

