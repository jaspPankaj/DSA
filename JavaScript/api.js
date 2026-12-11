// Exercise 1 – Fetch users

// Use this API:

// https://jsonplaceholder.typicode.com/users
// - Fetch all users.
// - Display their names in the console.
// - Display their email addresses.

const response = await fetch("https://jsonplaceholder.typicode.com/users");

if(response.ok)
{
    const users = await response.json();
    users.forEach(user => {
        console.log(`Username is ${user.name} and Email is ${user.email}`);
    });

}
else{
    console.log("Server Rejected Request");
}


// Exercise 2 – Fetch a single user

// Use:

// https://jsonplaceholder.typicode.com/users/1

// Display:
// - Name
// - Email
// - City
// Hint: City is available inside address.city.

const userData = await fetch("https://jsonplaceholder.typicode.com/users/3");

if(userData.ok)
{
    const user = await userData.json();
   console.log(`Username is ${user.name} and Email is ${user.email} lives at ${user.address.city}`);

}
else{
    console.log("Server Rejected Request");
}
// Exercise 3 – ARDHA product POST

// Create a POST request with this product:
// {
//     name: "Mayura Jhumkas",
//     price: 799,
//     color: "Antique Gold"
// }

// Print the server response.

const product = {
  name: "Mayura Jhumkas",
  price: 799,
  color: "Antique Gold",
};

const addProduct = async () =>{
    
    try{
        const productdata = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(product)
        });

        const data = await productdata.json();

        console.log(data);

    }catch(error)
    {
        console.log("Request Failed");
    }    
}

addProduct();