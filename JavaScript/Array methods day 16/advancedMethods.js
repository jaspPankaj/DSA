

// Create an ARDHA product object:
const product = {
    name: "Mayura Earrings",
    price: 499,
    color: "Golden",
    stock: 15,
    // seller : {name:"Ardha Jweles"}
};

// Complete these tasks:
// 1. Extract name and price using destructuring.
const {name , price} = product;
console.log(name,price);

// 2. Rename name to productName.
const {name : productName} = product;
console.log(productName);

// 3. Extract rating with a default value of 4.5.
const {rating="4.5"}=product;
console.log(rating);
// 4. Create a new object using spread syntax and add category: "Jewellery".
const newProduct ={
    ...product,
    category : "Jewellery"
}
console.log(newProduct);

// 5. Write a function calculateTotal(...prices) that returns the sum of all prices.


let prices = [10, 15, 85, 95, 2, 3];

const calculateTotal = (...prices) => {
    let total = 0;

    for (let p of prices) {
        total = total + p;
    }

    return total;
}

console.log(calculateTotal(...prices));
// 6. Use optional chaining to safely access product.seller.name.
console.log(product.seller?.name);
