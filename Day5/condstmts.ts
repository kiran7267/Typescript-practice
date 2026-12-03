//conditional statements

//if condition
/*
if(condition)
{
    //statements
}
*/

//ex:
/* let age:number=20

if (age>=18)
{
    console.log("eligible to vote")
} */

//if else condition
/*
if (condition)
{
    //statements
}
    else
{
    //statements    
}
    */
/* let num1:number=15

if (num1%2 == 0)
{
    console.log(`${num1} is even`)
}
else{
    console.log(`${num1} is odd`)
} */

//nested if else
/*
if(condition1)
{
 //statements
}
else if(condition2)
{
 statements
}
else 
{
 statements    
}
*/

//ex:
/* let marks:number=49

if (marks>=90 && marks<=100)
{
    console.log("grade A")
}
else if(marks>=70 && marks<=89)
{
    console.log("grade B")
}
else if(marks>=50 && marks<=69)
{
    console.log("grade C")
}
else 
{
    console.log("grade D")
} */

//switch case
/*
switch(expression)
{
case value 1: statement
break
case value 2: statement
break
default : statement
}
*/

//ex:
let day:number=2
switch(day)
{
case 1:
    console.log("monday")
    break
case 2:
    console.log("tuesday")
    break
case 3:
    console.log("wednesday")
    break
case 4:
    console.log("thursday")
    break
case 5:
    console.log("friday")
    break
case 6:
    console.log("saturday")
    break
case 7:
    console.log("sunday")
    break

default : console.log("invalid day")
}

//ex with expressions
let x:number=10, y:number=10

switch(x-y)
{
    case 0:console.log("result is zero")
    break
    case 5:console.log("res is five")
    break
    case 10:console.log("res is ten")
    break
}


