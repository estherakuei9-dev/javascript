/// working with indices 

let users = [
    "Yahaya",
 "Esther",
"Daniel",
    "Han",
    "Lovemore",
    
]
    
let otherusers = ["Ismail", "Uwase", "Simba"]

 //console.log(otherusers[2])

// console.log(users.length)

users[3]= "Daniel"

users[3] = users[3]+"Akilimail"

//console.log(users[3])

console.log(users)

users.push("patient")

console.log(users)

users.unshift("Aziza")

console.log(users)

users.pop()
console.log(users)

//users.shift()
console.log(users)


users.splice(2,3)
//console.log(users)

console.log(users)

let deletedusers = users.splice(2,3)

console.log(deletedusers)

let newUserDatabase = users.concat(deletedusers)

console.log(newUserDatabase)

  let indexOfHan =users.indexOf("John")

 // if(indexOfHan==-1){
  //  console.log("Han doent exist in our system")
 // }else{
  //  console. log("Han exist in our system")
 // }


 //let doesJohnExist= users.includes("John") 
 //console.log(doesJohnExist)

// users.push("John")

 // doesJohnExist= users.includes("John") 
// console.log(doesJohnExist)

let ages = [13,23,45,56,67,13]

let sortedAges =ages.toSorted()
console.log(ages)
console.log(sortedAges.reverse())


let indexOf13Yrolds = ages.indexOf(13)
console.log(`${indexOf13Yrolds} is the inde of 13 yr old `)


//let do45YroldExist = ages.includes(45)
//console.log(do45YroldExist)

console.log(users)
let toSortedUser = users.toSorted()
console. log(sortedUser)
console. log(sortedUser.reverse())