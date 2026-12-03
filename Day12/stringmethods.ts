//string - text or a combination of characters
/*
1. single quote - string literal ('singlequote')
2. double quotes - string literal ("doublequotes")
3. backtick ` `- string template - when try to use a string variable inside another string value $(variable)
4. string value is case sesitive
5. strings are immutable
//index in string starts with 0

' ' or " " or ` `

*/

//declaration
/* let str1:string="this is a string with double quote"
let str2:string='this is a string with single quote'
let str3:string=`this is a string with back tick`

console.log(str1)
console.log(str2)
console.log(str3)

//when to use back tick
let num:number=10
console.log(`number is: ${num}`) */


//string methods
 let str:string = "Hello, Typescript!"

//1. lenth - find lenght of string
 //console.log("length of string is",str.length)

//2. toUppercase() and toLowercase()
//console.log("uppercase string is",str.toUpperCase())
//console.log("lowercase of string is",str.toLowerCase())

//3. charAt(index) and indexOf(string)
//console.log(str.charAt(4))
//console.log(str.indexOf("Type"))

//4. substring()
//console.log(str.substring(7,18))
//console.log(str.substring(0,5))

//5. includes() - returns true or false
//console.log(str.includes("abc"))
//console.log(str.includes("Hello"))
//console.log(str.includes("hello")) //case sensitive

//6. startswith() and endswith()
//console.log(str.startsWith("H"))
//console.log(str.endsWith("!"))

//7. replace()
//console.log(str.replace("Hello","Welcome to"))

//8. split() - breaks the string into multiple parts based on the delimeter, returns an array
//ex1:
/* let words:string[]=str.split(" ")
console.log(words) */

//ex2:
/* let mystring:string="abc@gmail.com,abc" 
let arr=mystring.split(",")
console.log("email:", arr[0])
console.log("username:", arr[1]) */

//9. trim(), trimStart(), trimEnd()
/* let test = "   welcome"
console.log("original string:", test)
console.log("trimmed string:", test.trim())
console.log("trimmed string:", test.trimStart())
console.log("trimmed string:", test.trimEnd()) */

//10. concat()
/* let str1="hello"
let str2=" world"
let str3=" welcome"

console.log(str1.concat(str2))
console.log(str1+str2)
console.log("hello".concat(" world"))
console.log(str1.concat(str2).concat(str3)) */

//multiline strings
let multiline:string=`welcome
                   to typescript`

console.log(multiline)