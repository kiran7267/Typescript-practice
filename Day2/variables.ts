// variable is container which holds data


// var, let, const

//syntax: keyword variablename: data type (optional)=value
                        //var age:number = 10

//studentname="john";

// var vslet vs const
//---------------------
/*
 scope
 declaration/ value assignment
 re - declaration
 re - initialization/re - assignement
 hoisting
*/

//var- we dont use this in modern JS/TS because it has function scope and lead to unexpected errors
//let- use when you need a variable that can change
//const- use when the variable value does not change

//SCOPE- accessible area (functional scope / block scope)
//var is functional scope and let is block scope

//example1 var (functional scope)
/* function varScope()
{
    if (true)
    {
        var msg = "hello world"
        //console.log(msg)
    } 
    console.log(msg)   
}
varScope() */

//example2 let and const (block scope)
/* function blockScope()
{
    if (true)
    {
        let msg = "hello world"
        const msg1 = "hello"
        console.log(msg1)
        console.log(msg)
    } 
    //console.log(msg)
   // console.log(msg1)   
}
blockScope() */

//DECLARATION / VALUE ASSIGNMENT
//example1: var can be declared without initialization
    /* var x; //declaration
    console.log(x) //undefined
    x = 30; //initialization
    console.log(x) */

//example2:  let can be declared without initialization
    /* let y; //declaration
    console.log(y) //undefined
    y = 30; //initialization
    console.log(y) */

//example3: const must be initialized at the time of declaration
    /* //const z incorrect
    const z=30
    console.log(z) */

//RE - DECLARATION
//var - allows re declaration        
//example1
/* var city = "new york"
var city = "mumbai"
console.log(city) */

//let and const doesnt allow re declaration
//exaomple2
/* let num=1
//let num=2
console.log(num) */

//exapmple3
/* const num1=1
//const num=2
console.log(num1)
 */

//RE INITIALIZATION OR RE ASSIGNMENT
//example1 var and let both allows re assignement
/* var age = 11
age = 22
console.log(age)

let age1 = 11
age1 = 22
console.log(age1) */

//example2 const does not allow re assignment
/* const age2 = 22
//age2 = 33 */

//HOISTING
// var (hoisted with undefined), let and const (not initialized)
/* console.log(a)
var a =10
console.log(a) */

/* console.log(b)
let b =10
console.log(b) */

/* console.log(c)
const c =10
console.log(c) */







