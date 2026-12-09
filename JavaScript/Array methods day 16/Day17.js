// Exercise 1 – some()
// Check whether at least one product costs more than ₹350.
let prices = [100, 200, 300, 400];
let pysome = prices.some((p) => {
    return p > 350;
});
console.log(pysome);

// Exercise 2 – every()
// Check whether every student has passed (marks at least 35).
let marks = [45, 60, 75, 80];
let allPass = marks.every((mark) => {
    return mark >= 35;
});
console.log(allPass);


// Exercise 3 – includes()
// Check whether "Ring" exists in the array.
let products = ["Earrings", "Ring", "Necklace"];
console.log(products.includes("Ring"));

// Exercise 4 – indexOf()
// Find the index of "Necklace" in the same array.
console.log(products.indexOf("Necklace"));


// Exercise 5 – sort()
// Sort these numbers in ascending and descending order.

let numbers = [45, 12, 89, 3, 25];
let accesndingOrder = numbers.sort((a,b) => {
    return a-b;
});
console.log(accesndingOrder);

let descendingOrder = numbers.sort((a,b) => {
    return b-a;
});
console.log(descendingOrder);

// Exercise 6 – Method chaining
// - Filter prices greater than 200.
// - Subtract ₹50 from each selected price.
// - Print the final array.

let prices = [100, 250, 400, 150, 600, 800];
let finalResult = prices.filter(prices => prices > 400).map(prices => prices - 50);
console.log(finalResult);
