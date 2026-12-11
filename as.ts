//suppose we have a value but we don't know what value it is then we use unknown
let name:unknown = "bhanu"
name = 10//works

//we use as to believe which type of data value has
let username = name as string

username = "prasad"//works
//we get an error here because typescript already knows that the usename allows only string type
//username = 10//error

console.log(username)