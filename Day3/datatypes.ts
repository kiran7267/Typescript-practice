/*
type/datatype
annotations
type inference

let age:number=30

number > data type
annotation > :number - process of applying data type explicity to the variable
type inference > typescript will automatically apply data type based on variable during run time

two categories of data types
1. primitive data types (built in)
ex: number, string, boolean, null, undefined, any, union type, void
2. non primitive data types (objects)
ex: array, class, function, tuple, interface
*/

/*
1. number
represents both integer and floating numbers

let age:number=25
let price:number=5
let big:number=545454545

console.log("age",age)
*/

/*
2. string
we can declare string in 3 ways
1. single quote(' ')
2. double quote(" ")
3. backtick(` `)

let fname:string="john"
let lname:string='kennedy'
let mname:string=`charles`

console.log(fname+" "+mname+ " "+lname)
console.log(fname, mname, lname)
*/

/*
3. boolean
represents true or false

let isStudent:boolean=true
let hasJob:boolean=false

console.log("is student?", isStudent)
console.log("has job?", hasJob)
*/

/*
4. null and undefined
special types for absence of value

let emptyValue:null=null
let notAssigned:undefined=undefined

console.log(emptyValue)
console.log(notAssigned)
*/

/*
5. any
loses typescript benefits

let value:any="welcome"
console.log(typeof(value))

value=30
console.log(typeof(value))

value=true
console.log(typeof(value))

console.log(value)
*/

/*
6. union type

let id:number | string | boolean
id="wewe"
id=33
id=true
console.log(id)
*/

/*
7. void
used for functions that don't return any value
*/
function show():void
{
    console.log("welcome")
}
show()

function sum(x:number, y:number):number
{
    return(x+y)
}
let result=sum(10,20)
console.log(result)

