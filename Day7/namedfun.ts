//named functions : a functions that is declared with a name

/*

function functionname(parameter): return type
{
    statmenets
}
    function(); //callinig or invoking the function
    */

//exmaple name func with no parametrs and no return type

/* function display():void
{
    console.log("welcome")
}
display() //calling function */

//ex 2 named func with parameters and retunr type

/* function addnum(x:number,y:number):number
{
    return x+y
}
console.log(addnum(2,3)) */

//ex 3 named func with rest parameters
// rest parameters dont resctrict the number of values that you can pass to a function

/* function addnum(...nums:number[])
{
    let i
    let sum:number=0
    
    for(i=0;i<nums.length;i++){
        sum=sum+nums[i]
    }
console.log("sum of numbers is",sum)
}
addnum(1,2,3,4,5,6,7,8,9,10) */

//ex 4 named func with rest parameters but with diff data types

/* function findele(...ele:(number | string)[]):number
{
    return ele.length
}
console.log(findele(3,"john",4)) */


//ex 5 named func with optional parameters
/* function displayDetails(id:number, name:String, mailID?:string):void
{
    console.log("ID",id)
    console.log("Name",name)
    if(mailID!=undefined) //to avoid printing undefined
    {
    console.log("Email",mailID)
    }
}
displayDetails(12,"scot") */

//ex 6 named func with default parameters
function caldiscount(price:number, rate:number=0.50):void
{
    let disc = price*rate
    console.log("discount amount",disc)
}
caldiscount(500)

