export let appname="calculator"

export function add(a:number,b:number):number
{
    return a+b
}

export class formatter
{
    static toUpper(str:string):string{
        return str.toUpperCase()
    }
}
console.log(formatter.toUpper("welcome"))