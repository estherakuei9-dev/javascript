let sales ={
    ProductName:"Maize",
    tonnageInkgs : 500,
    amountpaid:11000,
    buyerName: "John"  
}
console.log(sales);

for (let keys in sales){
    console.log(keys)
}

for(let values in sales){
    console.log(sales[values])
}
for(let keys in sales){
    //console.log(`${keys}:${sales[values]}`)
}

sales.isCrediteSale = true
sales.dueDate="2025-12-30"
//console.log(sales)

// Exercise 3

let newSales= Object.keys(sales)
for (let items of newSales){
    console.log(items);
}
    if (typeof items=="string" || typeof items==="number"){
        console.log("the type is string or number")
    }
    else{
        console.log("No matching type");
    }

// credit sales

let creditSales={
    buyerName:"John",
    amountDue:3000,
    location:"Kampala",
    cost:1000,
}

//console.log(buyerName)

//const maganjostock=["Rice", "maize"]
//const maganjostock=["Bean", "peas"]

//const Stock = [...maganjostock,...creditSales.maganjostock];
//console.log(stock);

const procurment = {
    produce:"Bean"
}//

let number = 12
function (string);

console.log("5000")




