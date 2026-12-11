//we must explicitly specify the type for each parameter and we can specify return type for the function
function sumOfTwoNumbers(a:number, b:number):number{
    return a + b
}

console.log(sumOfTwoNumbers(10, 20))

function one(a:number, b:number){
    //this is why specifically use typescript because when user sends string for this operation user get unexpected ouput
    //to avoid this we use typescript to indicate the cause while development
    return a+b
}

// console.log(one(10, "20"))//it also works but indicates the issue
console.log(10, 20)//works

//we can specify the return type after the parameters

function addThreeNumbers(a: number, b:number, c:number): number{
    //indicates an issue because return type is expected to return the number but it is returning the string
    // return "bhanu"
    return 10
}

console.log(addThreeNumbers(10, 20, 30))

//it works because return type any we can return any type of value
function addThreeNumbersAgain(a: number, b:number, c:number): any{
    //indicates an issue because return type is expected to return the number but it is returning the string
    return "bhanu"
}

console.log(addThreeNumbersAgain(10, 20, 30))

//void mean the function is not expecting to return anything
function addThreeNumbersAgainAndAgain(a: number, b:number, c:number): void{
    //indicates an issue because return type is not expected 
    console.log(a+b+c)
}

addThreeNumbersAgainAndAgain(10, 20, 30)