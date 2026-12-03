//Arrays in typescript
/*
An array is a special type of vairable that stores multiple values
the values can be same type of different type
arrays are declared using [] or the generic Array<T> type
arrays are an ordered collection of elements
*/


//approach 1: using leteral
//let names:string[]=[] //declaration

//initializing/assigning values
/* names[0]="john"
names[1]="smith"
names[2]="peter"
names[3]="scott" */

//let names:string[]=["john","peter","scott"] //declaration + initialization

//console.log(names)


//approach 2: ising the generic Array<T> type

let empNames:Array<string>=["john","peter","scott"]

let empIDs:Array<number>=[101,102,103,]

let data:Array<String | number>=["john", 101, "peter", 102]

let data1:Array<any>=["john",101,true,null]

//console.log(data[1])
//console.log(data.length) // how many values are stored

//example 1: iterating over an array using a traditional for loop

/* for(let i=0; i<data.length; i++)
{
    console.log(data[i])
} */

//example 2: iteration using for in loop

/* for (let i in data)
{
    console.log(data[i])
} */

//example 3: iterating using for of loop
/* for (let value of data)
{
    console.log(value)
} */


//example 4: passing an array to the function
//search an element in an array using function
/* function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++)
{
    if(arr[i]===ele)
    {
        return true
    }
} 
    return false
}

let arr:number[]=[10,20,30,40,50,60]
console.log(search(30,arr))
console.log(search(100,arr)) */


//example 5: a function takes an array and returns an array

/* function capitalizewords(arr:string[]): string[]
{
    let result:string[]=[]
    for (let i=0;i<arr.length;i++)
    {
        result[i]=arr[i].toUpperCase()
    }
    return result
}

let words:string[]=["hello","woRLd"]
console.log(capitalizewords(words)) */


