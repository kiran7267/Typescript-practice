//anonymous func (unnamed func/nameless func)
/*
an anonymous funt is a func that does not have a name
instead it is assigned to a variable which acts as its name

syntax
let variable = function(parameters)
{
    //function body
}
    variable() //calling the function
    */

//ex1 
/* let msg = function(): string
{
    return "hello"
}
console.log(msg()) */

//ex2 anonymous func with parameters

let mul =function(a:number,b:number):number
{
    return a*b
}
console.log(mul(2,2))
