//


class Person{

    public name:string; // public property - accessible anywhere
    protected age:number //protected property - accessible within the class and its subclass
    private ssn:number //private property - accessible only within this class

    constructor(name:string, age:number, ssn:number)
    {
        this.name=name
        this.age=age
        this.ssn=ssn
    }

    displayInfo()
    {
        console.log(this.name)
        console.log(this.age)
        console.log(this.ssn)
    }

}

//child class
class Employee extends Person
{
    private employeeid:number

    constructor(name:string, age:number, ssn:number, employeeid:number)
    {
        super(name,age,ssn)
        this.employeeid=employeeid
    }

    showemployeeid()
    {

        console.log(this.name)//public
        console.log(this.age)//protected
        //console.log(this.ssn)//private not accessible
        console.log(this.employeeid)//private but within class accessible

    }
}

let emp = new Employee("john",30,1212,101)
emp.displayInfo()
emp.showemployeeid()

console.log(emp.name)//accessible
//console.log(emp.age)// not accessible
//console.log(emp.ssn)// not accessible