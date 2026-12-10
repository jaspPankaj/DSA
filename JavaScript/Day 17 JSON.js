const product = {
    name: "Shakti Earrings",
    price: 599,
    color: "Antique Gold"
};


// Complete these tasks:
// 1. Convert the product object into a JSON string.

let NewProduct = JSON.stringify(product);
console.log(NewProduct);

// 2. Save it in Local Storage using the key "ardhaProduct".

localStorage.setItem("ardhaProduct" , NewProduct);

// 3. Retrieve the saved information.
let newData = localStorage.getItem("ardhaProduct");
console.log(newData);


// 4. Convert it back into a JavaScript object.
let NewObject = JSON.parse(newData);
// 5. Print the product name and price.
console.log(NewObject.name , NewObject.price);
// 6. Remove the saved product using removeItem().

localStorage.removeItem("ardhaProduct");