// this tells typescript that the property defined in the type or interface is optional(Not Mandatory)
type User = {
    userId:number,
    name: string,
    role:string,
    address?:string
}
//it works because address is optional
let user1: User = {
    userId: 10,
    name: "Bhanu",
    role: "admin"
}

console.log(user1)

//type narrowing means checking it's specific type and before performing operation to reduce the risk
function findAddress(addr:User["address"]){
    console.log(addr)
}

findAddress(user1.address) // we undefined for this because it could be a undefined or string

//to reduce the risk we perform type narrowing
function calculate(value: string | number){
    if(typeof value === "string"){
        console.log(value.toUpperCase());
    }
    else{
        console.log(value ** 2)
    }
}

calculate("bhanu")

type ApiResponse = {
    success: true,
    data:string[]
} |
{
    success: false,
    error: string 
}

function getResponse(response:ApiResponse){
    if(response.success){
        console.log(response.success)
    }else{
        console.log(response.error)
    }
}

let res: ApiResponse = {
    success: true,
    data: ["Bhanu", "Ravi"]
};
getResponse(res)