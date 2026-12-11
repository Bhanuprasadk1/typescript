//We are telling to typecript to store only  to the variable isEmployee
//null means we intentionally represent the absence of a value.
let isEmployee:null|string = null

//If we try to store string it shows an error to indicete we are assigning wrong type of data
isEmployee = "20"
console.log(isEmployee)
// console.log(age)//output gives 20 because typescript doesn't block the execution it just indicates

isEmployee = null
console.log(isEmployee)