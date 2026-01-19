
let isloggedIn = true

if (!isloggedIn) {
    // you write your code for the truthy outcome
    console.log("you are not logged in, please login")
} else {
    // you write your code for the fasly outcome
    console.log("Hello, you are already logged in  ")
}

let roles = "Admin" | " Sales Agent" | "Accountant"

let userRole = "Sales Agent "

if (userRole = "Admin") {
    // show the UI or the website for admins
    console.log("sale agent")
} else if (userRole == "Sales Agent") {
    // show the UI for the website for sales agent
    console.log("You are a sales agent")
} else {
    console.log("You are an ordinary user")
}





let role = " Admin" || "Sales Agent" || "Accountant"
let userrole = "Product Manager"
let Privillege = " read" || "Write" || "delect" || "update"

let adminPrivilledge_1 = "read"
let adminPrivilledge_2= "write"
let adminPrivilledge_3= "update"
let message

if (role = "adminprivilledge") {
    if (adminPrivilledge_1 === read) {
        // show UI for the read operations
        console.log("This admin can read all information")
    } else if (adminPrivilledge_1 = "write") {
        // show UI for write operations
        console.log("This admin can write information")
    } else {
        // show different UI for the admin
        console.log("This admin has no privilledges")

    }
}
}

// console.log(message)


switch (userrole) {
    case "Admin": message = "This user is an admin";
        
        break;

    case"Sale Agent": message ="This user is sale agent";
        break;
        case"Accountant": message = "This user is an accountant"
        break;
default:message = "This user is not resistered";
break;
}
console.log(message)