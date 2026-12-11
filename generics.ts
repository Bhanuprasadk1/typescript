// without Generics 
//Here any types is not cecking whether the value is correct type or not so to avoid this isse we use generics
function getValue(value: any): any {
    return value;
}

let result = getValue("Bhanu");

console.log(result.toUpperCase());

//Generics allow you to create reusable functions, classes, and types 
//that work with different data types while maintaining type safety.
function getFirstIndex<T>(value:T[]): T | undefined{
    return value[0]
}

getFirstIndex<number>([10, 20]);

getFirstIndex<string>(["bhanu"])