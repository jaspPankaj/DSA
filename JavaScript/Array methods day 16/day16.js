// Write the JavaScript code for these exercises.

// Exercise 1 – forEach()
// Print every product with "ARDHA " before its name.
// Given:
let products = ["Earrings", "Necklace", "Ring"];

products.forEach((item)=>{
console.log("ARDHA " + item);
});

// Exercise 2 – map()
// Given:
// Create a new array with 10% added to every price.

let prices = [100, 200, 300, 400];
let discountedPrice = prices.map((p)=>{
    return p -((p*0.10));
})
console.log(discountedPrice);



// Exercise 3 – filter()
// Given:
// Create a new array containing only numbers greater than 10.

let numbers = [12, 5, 20, 8, 30, 3];

let newNumbers = numbers.filter((number)=>{
    return number > 10;
})
console.log(newNumbers);


// Exercise 4 – find()

// Given:
// Find the first price greater than 400.
let prices1 = [100, 250, 450, 600, 800];

let greaterNumberFind = prices1.find((p)=>{
    return p > 400;
});

console.log(greaterNumberFind);



// Exercise 5 – reduce()

// Given:
// Calculate the total price of all products.
let cart = [
    { item: "Earrings", price: 499 },
    { item: "Necklace", price: 799 },
    { item: "Ring", price: 299 }
];

let TotalPrice = cart.reduce((total,item)=>{
    // console.log("Total = "+ total, `Item With Price = ${item.price}`);
    return total + item.price;
},0);
console.log(TotalPrice);

