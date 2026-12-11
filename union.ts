//with number type we can store only number type data but what if user want to store other type of data
let count: number = 10
console.log(count)

// count = "bhanu" we get an error

//A Union Type allows a variable to accept more than one data type.
//we use | symbol for denoting the union 
let score: string | number = 10;
score = "20"
console.log(score)

//Union type with functions
function calculate(value:number|string){
    //it indicates issue becuse we toUpperCase can only be performed on strigs
    //what if the value is number then we get an error so to resolve this we use type Narrowing with typeOf
    // return value.toUpperCase() 

    if(typeof value === "string"){
        return value.toUpperCase()
    }else{
        return value ** 2
    }
}

console.log(calculate(10))

//union with arrays this allows array to store any number of strings or numbers
let values: (string | number)[] = [10, 20, "bhanu", "prasad"]
console.log(values)

//union with objects
type User = {
    userId: number | string,
    name:string
}

let user1:User={
    userId:10,
    name:"Bhanu Prasad"
}
console.log(user1)

let user2:User={
    userId: '11',
    name:"Kuruva"
}

console.log(user2)