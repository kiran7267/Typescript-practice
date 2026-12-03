/*Inheritance:
A class reuse the properties and methods of another class
Inheritance is a mechanism where once c;ass can inherit the properties and methods of another class
Inheritance allows you to reuse the functionality of an existing class without rewriting it
*/

/*
Method overriding:
A subclass can provide a specific implementation of a method that is already defined in its superclass
the method must have the same name, return type and parameters
*/

//A----proprties + methods (parent class/Base class/Super class)
//B extends A---properties + methods (Child class/ Derived class/Sub class)


//parent class
class Car
{
    name:string;
    color:string;
    model:string;

    constructor(name:string, color:string, model:string)
    {
        this.name=name
        this.color=color
        this.model=model
    }

    start()
    {
        console.log("car started...")
    }

    stop()
    {
        console.log("car stopped...")
    }

    displayInfo()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}`)
    }
}

//child class - Honda
class Honda extends Car
{
    year: number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model)
        this.year=year
    }

    //method overriding
    start()
    {
        console.log("honda started...")
    }

    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, yom:${this.year}`)
    }
}

//child class - Maruthi
class Maruthi extends Car
{
    year: number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model)
        this.year=year
    }

    //method overriding
    start()
    {
        console.log("maruthi started...")
    }

    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, yom:${this.year}`)
    }
}

//usage
//create honda object

let honda = new Honda("honda", "red", "city", 2024)
console.log(honda.name)
console.log(honda.color)
console.log(honda.model)
console.log(honda.year)

honda.start() //called child class method
honda.displayInfo()
honda.stop() //called parent class method
honda.yom()

//create maruthi object
let maruthi = new Maruthi("maruthi", "white", "omni", 1999)
console.log(maruthi.name)
console.log(maruthi.color)
console.log(maruthi.model)
console.log(maruthi.year)

maruthi.start()
maruthi.stop()
maruthi.displayInfo()
maruthi.yom

//parent class variable is holding child class object
let car:Car = new Honda("honda", "red", "city", 2024)
car.displayInfo()
car.start()
car.stop()
//car.yom()//not accessible as it is not available in parent class


