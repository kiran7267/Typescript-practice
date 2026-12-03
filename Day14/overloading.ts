//method overloading and constructor overloading in typescript

class Calculator
{
    constructor() //default constructor
    constructor(a:number, b:number) //parameterized constructor

    constructor(a?:number,b?:number)
    {
        if(a!==undefined && b!==undefined)
        {
            console.log("sum of a & b:",(a+b))
        }
        else
        {
            console.log("default constructor called...")
        }
    }


    //method overloading
    add(a:number,b:number):number
    add(a:number,b:number,c:number):number

    add(a:number,b:number,c?:number):number
    {
        if (c!==undefined)
        {
            return a+b+c
        }
        return a+b
    }

}

//usage
//constructor overloading
let calc1=new Calculator()
let calc2=new Calculator(10,20)

//method overloading
console.log(calc1.add(10,20))
console.log(calc2.add(10,20,30))

