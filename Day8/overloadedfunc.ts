//step1: write a signature of func
//step2: implement a func
//step3: calling the func

//ex1 diff parameters
/* function getinfo(id:number):string
function getinfo(name:string):string


function getinfo(param: number|string):string
{
    if(typeof param=="number")
    {
        return (`user id is ${param}`)
    }
    else
    {
        return (`user name is ${param}`)
    }
}
console.log(getinfo(101))
console.log(getinfo("john")) */

//ex2 diff number of parameters
/* function add(a:number,b:number):number
function add(A:number,b:number,c:number):number

function add(a:number,b:number,c?:number):number
{
    if(c !==undefined)
    {
        return a+b+c
    }
    return a+b
}
console.log(add(1,2))
console.log(add(1,2,4)) */


//ex3 diff retunr types
/* function processInput(input:string):string
function processInput(input:number):number

function processInput(input:string|number):string | number
{
    if(typeof input==="string")
    {
        return input.toUpperCase()
    }
    else
    {
        return input*2
    }
}
console.log(processInput("welcome"))
console.log(processInput(5)) */

//ex4 
function greet(name:string):string
function greet(age:number):string
function greet(ismarried:boolean):string

function greet(value:any):string
{
    if(typeof value==="string")
    {
        return `hello ${value}`
    }
    else if(typeof value==="number")
    {
        return `you are ${value} years old`
    }
    else
    {
        let res:string=value?"married":"single"
        return res
    }

}
console.log(greet("john"))
console.log(greet(30))
console.log(greet(true))
console.log(greet(false))
