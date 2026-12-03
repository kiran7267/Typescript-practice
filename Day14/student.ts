/* 
1. class
2. read only properties
3. optional property
4. Static properties and methods
    //static properties/methods are common/shared across all the objects
    //static properties/methods can be accessed through class name directly
    //static properties/methods can be modified using any object
    //we cannot use this for static properties, instead we can use class name
*/

class Student
{
    readonly studentId:number; //can only be assigned once, inside constructor
    name:string; //regular property
    email?:string; //optional property
    static schoolName:string = "greenwood high school" //static variable shared among all instances/objects

    //constructor
    constructor(id:number,sname:string,semail?:string)
    {
        this.studentId=id;
        this.name=sname
        this.email=semail //if you dont pass email then it is undefined
    }

//method

displayInfo():void{
    console.log("Student ID: ",this.studentId)
    console.log("Student name: ",this.name)

    if (this.email)
    {
        console.log("Student email: ",this.email)
    }
    else
    {
        console.log("email is not provided")
    }
    console.log("school name: ",Student.schoolName)//access static property using class name itself
}

static changeSchoolName(newName:string):void{
    Student.schoolName=newName
}

}

//usage
let s1=new Student(101,"john")
let s2=new Student(102,"jack","jack@gmail.com")

//disaply student info
s1.displayInfo()
s2.displayInfo()

//trying to modify student id of s1 object
//s1.studentId=103 //throws error 

//change school name using static method
Student.changeSchoolName("sunrise academy")

//disaply student info after change of school name
s1.displayInfo()
s2.displayInfo()

