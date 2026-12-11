//Array is a collection of multiple values
//the array type can store only number type of data if we try to store other type of data it indicates an error
let age : number[] = [10];
console.log(age)
//Indicates an error type string is not assignable to type number
// age.push("bhanu")

//the array is allowed to store only strings
let features: string[] = ["dashboard", "Attendance"];
console.log(features)
features.push("tasks")//works
// features.push(10) indicates an arror

//the array is allowed to store only booleans
let projectsStatuses: boolean[] = [true, false]
console.log(projectsStatuses)
// projectsStatuses.push("status1") indicates the error
projectsStatuses.push(true) //works
console.log(projectsStatuses)


//any type cn store any type of values
let count: any = 10;//works
count = "bhanu"//works
count = Boolean//works
console.log(count) 

let example: any[] = [10, "bhanu", true, null, undefined, 23.5];
console.log(example)

//array can store only specified type of data in the array
let specific:( string | number )[] = [10, 20, "prasad"]
// specific.push(true) indicates an error
specific.push(10)//works

//The element at index 0 must be string and at index 1 element must be number after that it can allow any number of strings and numbers length doesn't matter
let calc: [string, number] = ["bhanu", 10]
calc.push(10)//works
calc.push(20)//works
// calc.push(true) it doesn't work because it only allows strings and numbers
console.log(calc)

