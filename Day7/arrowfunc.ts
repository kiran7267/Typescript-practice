//arrow funct or lamda func

/*
lamba refersto anonymous func in programming
lamba func are a consicse mechanism to represent anonymous func
these func are called as arrow func

there are 3 parts to a lamda func

1. parameters - a func may optionally have parameters
2. the fat arrow notation/lamda (=>) it is also called as goes to operator
3. statements - represent the function instructions set

syntax

let variable = (parameters) =>
{
    block of code
}
    variable()
    */

//ex1 no parameters and no retun vale

/* let msg = ():void =>
{
    console.log("hello")
}
msg() */

//ex2 with parameters and return value
/* let num = (a:number,b:number):number =>
{
    return a+b
}
console.log(num(2,2)) */

// ex3 arrow func with implicit return 
//works only you have one statement
/* let num = (a:number,b:number):number =>a*b
console.log(num(3,2)) */



//ex4 arrow func with optional parameters
/* let data=(id:number, name:String, mailID?:string):void =>
{
    console.log("ID",id)
    console.log("Name",name)
    if(mailID!=undefined) //to avoid printing undefined
    {
    console.log("Email",mailID)
    }
}
data(12,"scot") */

//ex5 arrow func with default parameters
/* let discount = (price:number, rate:number=0.50):void =>
{
    let disc = price*rate
    console.log("discount amount",disc)
}
discount(500) */

//ex6 arrow func with rest parameters
// rest parameters dont resctrict the number of values that you can pass to a function

let sum1=  (...nums:number[]) =>
{
    let i
    let sum:number=0
    
    for(i=0;i<nums.length;i++){
        sum=sum+nums[i]
    }
console.log("sum of numbers is",sum)
}
sum1(1,2,3,4,5,6,7,8,9,10)