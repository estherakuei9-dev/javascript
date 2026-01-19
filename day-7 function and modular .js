// function

function returnSumofTwoNumber(number1,number2){
    let sum = number1 + number2
    return sum
}

 let _sum = returnSumofTwoNumber(10,20)

// console.log(_sum)

function welcomingMessage(){
    console.log("Welcome to karibu Groceries")
}

//welcomingMessage()

function calculateTax(amount,taxRate=0.18){
    let tax = amount * taxRate
    return tax
}
//console.log(calculateTax(5000,0.3))

let firstName = "Simon Droti"

//console.log(firstName.split(" ",2))

let sumArray = function(numbers){
    for(let index =0;index<numbers.length;index++){
        sum += numbers[index]
    }
    return sum
}

let isNameValid = (name) =>name.length >2

console.log(isNameValid("Esther"))




let names = ["Lovemore","Esther", "Omer", "Kista", "Omer", "Kista",]

//console.log(names)
//let filteredName = names.filter((name)=> name==="Kista")
//console.log(filteredName)


let age =25

function showAge(){
    let age =30
    //console.log(age)
}

//showAge()

// arrow function

function showAge(){
    //console.log(age)
}

let ages = [23,24,12,43,55,86,56,21,1,42,2,32]

 let filterAges = ages.filter((ages)=>age<25)

console.log(ages)
console.log(filterAges)