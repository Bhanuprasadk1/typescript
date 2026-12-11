//Sometimes you want to prevent a property from being modified after an object is created.
interface User{
    readonly userId: number
    name:string
}

let user: User = {
    userId :10,
    name:"bhanu prasad"
}

console.log(user)

user.name = "kuruva"//works
// user.userId = 20 //doesn't work