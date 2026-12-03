let a:number=10, b:number=20

//arithematic operators

/* console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(b/a)
console.log(a%b)
console.log(5**2) */

//assignment operators or short hand operators
a=10
b=5
//a=a+b
//or
//a+=b
/* console.log(a+=b) //a is 15
console.log(a-=b) //a is 10
console.log(a*=b) //a is 50
console.log(a/=b) //a is 10
console.log(a%=b) //a is 0 */

//relational operators or comparision operators
//always returns a boolean value
a=10
b=20
/* console.log(a<b)
console.log(a>b)
console.log(a<=b)
console.log(a>=b)
console.log(a==b)
console.log(a!=b)
console.log(a===b) */ //strict equality

//difference between == and ===
/* let num1:any=10 //num type
let num2:any="10" //string type

console.log(num1==num2) //compares only values
console.log(num1===num2) //compare data type */


//logical operators
//works between boolean variables
//always return true or false
/* let b1:boolean=true
let b2:boolean=false

console.log(b1 && b2)
console.log(b1 || b2)
console.log(!b1)*/

//combination of logical and relational operators

/* console.log(20>10 && 10>5)
console.log(20<10 || 10<5) */

//increment(++) and decrement(--) operators

let x:number=10
let y:number=20
//x++ //post increment
let res:number=x++
console.log(res)
//++x //pre increment
let res1:number=++x
console.log(res1)


//y-- //post decrement
let resd:number=y--
console.log(resd)
//--y //pre decrement
let resd1:number=--y
console.log(resd1)

//ternary operator or conditional operator
// symbol ?:
// syntax - exp ? res1 : res2

let z:number=100, w:number=200
let rest:number=(z>w) ? z:w
console.log(rest)

let age:number=30
let resage:string = (age>=30)? "adult" : "minor"
console.log(resage)






