//methods in arrays

//1. push() - adds a single/multiple elements to the end of the array
//syntax: array.push(elements1, ...., elementsN)

let numbers: number[]=[1,2,3,4,5]
let fruits: string[]=["apple", "banana", "grapes","orange", "kiwi"]
//console.log(numbers)

//numbers.push(6,7) //push method
//console.log(numbers)

//2. pop() - removes the last elements from the array
//syntax: array.pop()

//numbers.pop() //pop method

//if you want to print the last element removed
//let remele = numbers.pop()
//console.log(remele)


//3. shift() - removes th first element from an array
//syntax: array.shift()

//numbers.shift()
//console.log(numbers)


//4. unshift() - adds single/multiple elements to the beginning of the array
//syntax: array.unshift(element1, .....,elementN)

//numbers.unshift(0,-1)
//console.log(numbers)

//5. concat() - combines twwo or more arrays
//syntax: array.concat(value1, .....,valueN)

//let combine = numbers.concat([8,9],[10])
//console.log(combine)

//6. slice() - extract a section of an array
//starting index starts from zero
//ending index will be exclusive. ex: if 3 is ending index it will consider 2 (3-1=2)
//syntax: array.slice(start, end)

//let extractedarray=fruits.slice(0,3)
//console.log(extractedarray)

//7. splice() - adds/removes elements from an array(from everywhere)
//syntax: array.splice(start, deletecount, item1,.....,itemN)

//let removedele = fruits.splice(1,2)
//console.log(fruits)
//console.log(removedele)

//ex2 - not removed but added
/* fruits.splice(1,0, "pineapple", "guava")
console.log(fruits) */

//ex3 - removed and also added
/* fruits.splice(1,2,"mango", "cherry")
console.log(fruits) */

//8. indexOf() - finds the index of element ifelement not found then return -1
//syntax: array.indexOf(seachElemet) or array.indexOf(searchElement,starting index)

//ex1
let banananindex = fruits.indexOf("banana")
console.log(banananindex)

//ex2
let indexnotfound = fruits.indexOf("papaya")
console.log(indexnotfound)

//ex3
let grapeindex=fruits.indexOf("grapes",1)
console.log(grapeindex)

//9. includes() - checks if an element exists
//true or false
//syntax: array.includes(searchElement, fromIndex)

let foundornot = fruits.includes("papaya")
console.log(foundornot)

//10. toString() - convert array to string
//syntax array.toString()

let numbersString=numbers.toString()
console.log(numbersString)

let myarray:string[] = ['w','e','l','c','o','m','e']
console.log(myarray)

let str:string=myarray.toString()
console.log(str)