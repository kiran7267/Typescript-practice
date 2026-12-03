/* object - object contains peoperties and behaviour
object contains variables and methods
object is collection of key and value pairs

ex:
emplyee: name, design, sal, dep
         bonus(), getemdetails()

-diff ways to create an object in JS/TS
1. using object type - directly define the values for varioables (JS/TS)
2. inline type object - we also define the datatype of the keys (TS)
3. using type aliases (TS)
4. using the classes (JS ES16 / TS)
*/

//1. using object type - directly define the values for varioables (JS/TS)
//the typescript object type representing all values that are not in primitive types

//let employee:object = {name:"john", age:30, salary:50000, job:"engineer"}

/* let employee = {
    name:"john", 
    age:30, 
    salary:50000, 
    job:"engineer",
    getDetails:function(){
        return `${this.name} is a ${this.job} earning ${this.salary}` 

    }
} */
//console.log(typeof employee)

//accessing object - approach 1 (using notation)
//console.log(employee.name,employee.age)
//console.log(employee.getDetails())

//accessing a object approach 2
//console.log(employee["name"],employee["age"])
//console.log(employee["getDetails"]())

//modify the value
//employee.job="managaer"
//console.log(employee.job)

//2. inline type object - we also define the datatype of the keys (TS)
/* let student:{
    name:string
    age:number
    grade:string
    getSummary: ()=>string
}=
{
    name:"scott",
    age:15,
    grade:"A",
    getSummary:function()
    {
        return `${this.name} is ${this.age} years old and scored grade ${this.greade}`
    }
}
console.log(student.getSummary()) */


//3. using type aliases (TS): allows creating a new name for an existing type

/* type product={
    name:string,
    price:number,
    getInfo:()=>string
}

let book1:product={
    name:"learn TS",
    price:22,
    getInfo:function(){
        return `${this.name} costs ${this.price}`
    }
}

let book2:product={
    name:"learn java",
    price:33,
    getInfo:function(){
        return `${this.name} costs ${this.price}`
    }
}

console.log(book1.getInfo())
console.log(book2.getInfo()) */

//4. using the classes (JS ES16 / TS)
class Person{

    ssn: string;
    firstname: string;
    lastname: string;


    constructor(ssn:string,firstname:string,lastname:string){
           this.ssn= ssn
           this.firstname=firstname
           this.lastname=lastname
    }

    getFullname():string{
        return`${this.firstname} ${this.lastname}`
    }

    getDetails():string{
        return `SSN: ${this.ssn}, Name: ${this.getFullname()} `
    }
}


//object creation
let Person1=new Person("1233","john","smith")
console.log(Person1.getDetails())

let Person2=new Person("31232","hello","john")
console.log(Person2.getDetails())

