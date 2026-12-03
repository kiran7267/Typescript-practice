//a tuple is a fixed length array where each element has a specific type
//it helps in storing multiple fields of different data types together

//example 1: tuple with 2 values
/* let person:[string,number]=["john",101]

console.log(person[0])
console.log(person[1]) */

//example 2: tuple with multiple values
let user:[number,string,boolean,number,string]=[10,"john",true,101,"welcome"]

//console.log(user)

//example 3: iterating over a tuple using a traditional for loop
/* for (let i=0;i<user.length;i++)
{
    console.log(user[i])
} */

//example 4: iterating using a for in loop
/* for (let i in user)
{
    console.log(user[i])
} */

//example 5: iterating using a for of loop

/* for (let value of user)
{
    console.log(value)
} */


//example 6: tuple array
let students:[number,string][]=[[101,"john"],[102,"peter"],[103,"smith"]]

console.log(students.length)
console.log(students[0])

let tp=students[0]
console.log(tp[1])
