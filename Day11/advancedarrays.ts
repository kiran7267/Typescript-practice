//1. forEach() - executed a function once for each array element
//it takes function as a parameter
//syntax: array.forEach(function(currentvale, index, array){})
/*
currentvalue - current element being processed in the array
index (optional) - index of the current element bieng processes in the array
array (optional) - array the current element belongs to
*/


//ex1: get index of all elements along with value

let fruits:string[]=["apple", "orange", "banana", "mango", "kiwi"]
/* console.log("using loop method")

for (let i in fruits)
{
    console.log(i,fruits[i])
} */

/* fruits.forEach(function(element, index){

    console.log(`${index}`,`${element}`)
}) */

//ex2: 
/* fruits.forEach(function(element, index){

    console.log(element.toUpperCase())
}) */


//2. map() - creates a array witht the result of calling the function on every element of an array
// it takes function as a parameter
// returns the same number of e;ements that we have in original array
//syntax: array.map(function(currentvalue, index, array){})

//ex1: get square of all the numbers in an array

let numbers:number[]=[1,2,3,4,5]
/* let squarednumbers = numbers.map(function(element){

    return(element * element)
    
})
console.log(numbers)
console.log(squarednumbers) */

//ex2: double each number
/* let doublednumbers = numbers.map(function(element){

    return(element * 2)
    
})
console.log(numbers)
console.log(doublednumbers) */

//3. filter() - creates a new array with all the elements that pass or satisfy the function
//it takes function as a parameter
//returns either same or fewer number of elements compared to original array
//syntax: array.filter((function(currentvalue, index ,array){})

//ex1: get the only even numbers from an array
/* let evennumbers = numbers.filter((num)=>{

    return (num%2==0)

})
console.log(evennumbers)

//ex2: numbers greater than 3
let filterednum=numbers.filter((num)=>num>3)
console.log(filterednum) */

//4. reduce() - applies on every element of an array and returns a single value
//syntax array.reduce(function(accumulator,currentvalue,index,array){})

//ex1: get total sum of all the elements in an array
/* let total = 0
for (let i=0;i<numbers.length;i++)
{
    total=total+numbers[i]
}
console.log(total)

let reduceresult = numbers.reduce((total,element)=>{

    return(total+element)
})
console.log(reduceresult) */

//5. some() - checks if any element satisfies a condition
//returns true if at least one element passes the condition else false
//syntax: array.some(function(currentvalue, index, array){})

//ex1: check array contains negative elements
/* let hasNegative = numbers.some((element)=>element<0)
console.log(hasNegative)

let hasPositive = numbers.some((element)=>element>0)
console.log(hasPositive) */

//6. every() - checks if all elements satift condition
//returns true if all elements pass the condition
//syntax: array.every(function(currentvalue, index, array){})

//ex1: 
let alleven = numbers.every((element)=>element%2==0)
console.log(alleven)