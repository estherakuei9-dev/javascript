// classes and oop

class Car {
    color = "Red"
    engineSize = "2000cc"
    topSpeed = 250
}

// define an object
class Sale{
    id = 1
    amountDue = 56000
    purchasedDate
    isCreditSale = true
constructor(id,amountDue,purchasedDate,isCreditSale){
    this.id = id
     this.amountDue = amountDue
      this.purchasedDate = purchasedDate
       this.isCreditSale = isCreditSale
}
}

// intialise our objects
//let sale1 = new sales(1,4500,new Date("2026-01-6"))
//let sale2 = newSales()
//console.log(sales)

class procurmentRecord{
    constructor(name,tonnage,totalCost){
        this.name = name
         this.tonnage = tonnage
          this.totalCost = totalCost
    }
}
   // let produce1 = new procurmentRecord("maize",5000,200000,new Date)


    ///
    let userName = "Aziza"

    let userName2= new String("Aziza")

    console.log(userName.userName2)
    console.log(userName2.toString())

    console.log(userName2.length)

    









class KGLSale {
    constructor(produceName,toonage, saleDate, totalCost,Currency){
        this.tonnage=toonage
         this.saleDate=saleDate
          this.Currency=Currency
           this.totalCost=totalCost
           super(produceName,toonage, saleDate, totalCost,Currency)
    }
}

let Sale= new KGLSale("Maize",5000,200000,new Date("2026-6-06"),"Yes")
let cre
class