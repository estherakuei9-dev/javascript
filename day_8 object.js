// object


let product ={
    name: "Milk",
    weight: "2500",
    purchasedBy: "Kista",
    purchasedDate:"newDate2025-12-10",
    isAvaiabe : "true",
    currency : "UGx",
    "deleteBy" :"Kevin"
}




//console.log(product.purchasedDate)
//console.log(product.currency)

//console.log(product["price"])
//console.log(product["deletedBy"])

let deletedBy= "deleted by"

//console.log(product[deletedBy])

product.currency="USD"
console.log(product)

product["deletedDate"]=new Date("2025-10-10")
console.log(product)

delete product["deletedDate"]
console.log(product)


for(const key in product){
   // console.log(key)
  // console.log(product[key])

}

 //console.log(Object.keys(product))

 //console.log(Object.values(product))

 console.log(Object.entries(product))