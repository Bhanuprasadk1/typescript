//Here we wrote string | number for variable so what if we have 10 variables with same string or number the code is redundant 
//and increases file length so to resolve this we have type in typescript
//Type Aliases allow you to create your own custom type names.
let count1: string | number = 10
let count2: string | number = 20
let count3: string | number = 30

type count = string | number;

//now we can replace string | number with count for all count variables
let count11: count = 10
let count12: count = 20
let count13: count = 30

//objects
let user11:{
    name: string,
    age: number
}={
    name:"bhanu",
    age:23
}

let user12:{
    name: string,
    age: number
} = {
    name:"prasad",
    age:23
}

console.log(user11)
console.log(user12)
//Objects with type aliases
type details = {
    name: string,
    age:number
}

let user1: details={
    name: "bhanu",
    age: 23
}
let user2: details={
    name:"prasad",
    age: 23
}
console.log(user1)
console.log(user2)


//type aliases with functions
type calculate = (a:number, b:number)=>number
let calculate1:calculate = (a, b)=>{
    return a+b
}

let calculate2:calculate = (a, b)=>{
    return a+b
}

//type aliases with intersection
type details1 = {
    name: string,
    age: number
}

type details2 = {
    gender: string,
    occupation: string
}

type detailss = details1 & details2
//This gives an error if we don't pass all properties defined in both details 1 and details2 
//if there are any optional values we can use ?
let user21: detailss = {
    name:"bhanu prasad",
    age: 23,
    gender: "male",
    occupation:"IT"
}
console.log(user21)

//type alises with unions

type status = "success" | "pending" | "failed"

let projectStatus: status = "success"
let employeeStatus: status = "pending"
console.log(projectStatus)
console.log(employeeStatus)