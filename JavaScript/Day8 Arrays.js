// 1. Create an array containing five of your favourite products.

let products = ["Earrings", "Necklace", "Bangles", "Bracelet", "Pendant"];

console.log(products);

// 2. Print the first and last elements.
console.log(products[0]);
console.log(products[4]);

// 3. Change the second element to "Gold Earrings".
products.splice(1, 1, "Gold earrings");
console.log(products);

// 4. Add "Ring" at the end using push().
products.push("rings");
console.log(products);

// 5. Remove the first element using shift().
products.shift(0);
console.log(products);

// 6. Print the total number of elements.
console.log(products.length);


// 8. Create a new array using slice() containing the first three elements.
// 9. Remove two elements starting from index 1 using splice().


let newProducts = products.slice(0, 3);

console.log("New Array:", newProducts);
console.log("Original Array:", products);


// Task 9: Remove two elements starting from index 1 using splice()
products.splice(1, 2);
console.log("Updated Array:", products);


// 10. Create an array of prices [200, 350, 500, 150] and calculate their total using a loop.

let prices = [200, 350, 500, 150];
let sum = 0;
for(let product of prices){
    sum += product;
}
console.log(sum);