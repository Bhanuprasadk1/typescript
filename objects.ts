//it indicates the error because we have defined three types but gave only two properties to resolve this ?(optional)
// let details:{
//     name: string,
//     age: number,
//     isEmployee: boolean
// } = {
//     name: "Bhanu Prasad Kuruva",
//     age: 23
// }

//it works because isEmployee key is optional
// let details:{
//     name: string,
//     age: number,
//     isEmployee?: boolean
// } = {
//     name: "Bhanu Prasad Kuruva",
//     age: 23
// }

//works and order is not strict
// let details:{
//     name: string,
//     age: number,
//     isEmployee?: boolean
// } = {
//     age: 23,
//     name: "Bhanu Prasad Kuruva"
// }


//works
let details:{
    name: string,
    age: any,
    devices:(number | string)[],
    isEmployee?: boolean
} = {
    age: "23",
    name: "Bhanu Prasad Kuruva",
    devices: [10, 20, 30, "10"]
}
console.log(details)