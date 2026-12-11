type User = {
    id: number,
    name: string 
}

let user1 = {
    id: 1,
    name:"bhanu"
} satisfies User;

console.log(user1)