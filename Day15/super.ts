//super() - used to invoke immediate parent class constructor
//super - used to invoke immediate parent class method
//super cannot be used to invoke parent class properties but in java it is possible

class Parent{

    num:number=10

    constructor()
    {
        console.log('this is parent class constructor')
    }

    display()
    {
        console.log('display method from parent class')
    }
}

class Child extends Parent{

    num:number=20 //overidden
    constructor()
    {
        super()//this will call parent class constructor (must be called)
        console.log('this is child class constructor')
    }

    show()
    {
        //console.log(super.num) //not possible in TS
        console.log(this.num)
        console.log('this is child class show method')
    }

    //overrided method
    display()
    {
        super.display() //this will invoke parent class method
        console.log('this is display method from child class')
    }
}

let c1 = new Child()
c1.show() //child class
c1.display() //child class