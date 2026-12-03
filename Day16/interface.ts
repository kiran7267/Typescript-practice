/*
-an interface in typescript is a way to define the structure of an object
-it tells the compiler what properties and types an object shold have
-its like a blueprint for objects

Abstract method - we only have signature of the method (thiere is no implementation)

interface InterfaceName
{
properties
abstract methods
}

1.regular properties
2.optional properties
3.readonly properties & function types
4.extending interfaces
5.class implements interface
*/

//example 1: basic interface
/* interface Person
{
    name:string
    age:number
}

let student: Person={
    name:"John",
    age:30
}
console.log(student.name)
console.log(student.age) */



//example 2: optional properties (?)
/* interface Employee
{
    eid:number
    ename:string
    edepartment?:string //optional property
}
let emp:Employee={
    eid:111,
    ename:"kiran"
}

let emp1:Employee={
    eid:112,
    ename:"smith",
    edepartment:"accounts"
}

console.log(emp.eid,emp.ename,emp.edepartment)
console.log(emp1.eid,emp1.ename,emp1.edepartment) */

//example 3: readonly properties & function type
/* interface Book
{
    title:string
    readonly isbn:string

    display():void //abstract method
}

let b1: Book={
    title:"learn playright",
    isbn:"123-ABC",

    display() {
        console.log(b1.isbn,b1.title)
    }
}

console.log(b1.title)
console.log(b1.isbn)
b1.display()

console.log("after changing values...")
b1.title="learn typescript"
console.log("after changing title",b1.title) */

//b1.isbn="xyz" //throws error


//example 4: extending interfaces 

//parent interface
/* interface Animal
{
    name:string
}

//child interface
interface Dog extends Animal{
    color:string
}

let mydog:Dog={
    name:"buddy",
    color:"brown"
}

console.log(mydog.name,mydog.color) */

//example5: 
//class can extends another class
//interface can extends another interface
//class can implement interface

/* interface Animal{
    name:string
    sound():void
}

class Dog implements Animal{
    name:string
    color:string

    constructor(name:string,color:string)
    {
        this.name=name
        this.color=color
    }
    sound(){
        console.log("bark... ")
    }
}
let pet=new Dog("tom","brown")
console.log(pet.name)
console.log(pet.color)
pet.sound() */




