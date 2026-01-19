// higher order functions


function greet(){
    return "Hello"
}

// HDF

function execute(action){
 console.log(action())
}


//execute(greet)


let produce =["Maize", "Beans","Tomato","Rice"]

produce.forEach((produce,index)=>{
    console.log(`${produce} is index number ${index}`)
})


let emails =["hana@student.refactory.academy","Odongo@student.refactory.academy","ismail@student.refactory.academy","Esther@student.refactory.academy"]

function sendMail(emailAddress){
    // impiement your for send email

    console.log(`Email was successfully sent to ${emailAddress}`)
}

emails.forEach((emails)=>{
    //sendMail(emails)
})


let capitalisedEmails =emails.map((emails)=>{
    return emails.toLocaleUpperCase()
})

//console.log(emails)
//console.log(capitalisedEmails)

const prices =[100,200,300];

// create new array with double the values

const doublePrices =prices.map((prices)=>{
    return prices * 2;
});

//console.log(doublePrices);// [200,400,600]
//console.log(prices) // [100,200,300](original unchange)

const rawCosts =[5000,12000,7500];

//const formatted = rawCosts.map(cost =>`${cost} UgX`)
//console.log(formatted)
// ["5000 UgX","12000UgX","7500UgX"]



let ages=[23,28,13,43,536,23,43,12,23,54,21]

 let filteredAges=ages.filter((ages)=>ages<= 25)

 //console.log(ages)
 //console.log(filteredAges)

 let Sales=[
    {customerName :"Simon", isCreditsale :true, amount:10_000},
    {customerName :"Omer", isCreditsale :false, amount:15_000},
     {customerName :"Alain", isCreditsale :true, amount:20_000},
      {customerName :"Daniel", isCreditsale :false, amount:55_000}

 ]

let filteredSales= Sales.filter((Sales)=>Sales.amount>15000)

//console.log(filteredSales)

let sum=ages.reduce((sum,currentAges)=>{
    return sum+ages
},0)

//console.log(sum)

let Donations=[
    {donor :"Paul",amount :500},
    {donor :"Kitsa",amount :400},
    {donor :"Lovemore",amount :300},
    {donor :"Uwase",amount :200},
    {donor :"Omer",amount :1500},
]

let receiveDonations = Donations.reduce((totalDonation,donor)=>{
    return totalDonation.amount
})
console.log("we have so far receive"`${Donations}`)
