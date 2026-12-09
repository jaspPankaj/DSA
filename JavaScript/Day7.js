// A. Practical coding assignments
// Task 1 – Greeting Function

// Create a function called greet that prints:
// Welcome to JavaScript!
const greet = function(){
    console.log(" Welcome to JavaScript");
};
greet();



// Task 2 – Addition Function
// Create a function that accepts two numbers and returns their sum.
// Example:
// add(10, 20); // 30

const add = function(a, b) {
    return a + b;
};

console.log(add(10, 20));


// Task 3 – Square Calculator
// Create a function that accepts a number and returns its square.
// Example: square(5) should return 25.
const square = function(a){
return a*a;
}
console.log(square(5));


// Task 4 – Even or Odd
// Create a function that accepts a number and returns "Even" or "Odd".

const checkEvenOdd = function(a){
    if( a % 2 === 0){
        return("Even");
    }
    else{
        return("Odd");
    }
}
console.log(checkEvenOdd(7092));


// Task 5 – Largest Number
// Create a function that accepts two numbers and returns the larger number. Also handle the case where both are equal.


const numBigSmall = function(a, b) {
    if (a > b) {
        return a + " is bigger";
    }
    else if (a < b) {
        return b + " is bigger";
    }
    else {
        return "Both are equal numbers.";
    }
};

console.log(numBigSmall(5, 98));

// Task 6 – ARDHA Discount Calculator

// Create a function that accepts a product price and returns the final price after a 10% discount.

const discountCalculator = function(price) {
    let discount = price * 10 / 100;
    let finalPrice = price - discount;

    return finalPrice;
};

console.log(discountCalculator(500)); 


// Task 8 – Arrow Function
// Create an arrow function that accepts three numbers and returns their average.
const numAvg = (a,b,c) => {
    return (a+b+c) / 3;
}
console.log(numAvg(2,4,6));


// Task 9 – Default Parameter
// Create a greeting function with a default name "Customer".

const greeting = function(name = "Customer") {
    return `Hello, ${name}! Welcome to ARDHA.`;
};

console.log(greeting("Ishika"));
// Output: Hello, Ishika! Welcome to ARDHA.

console.log(greeting());
// Output: Hello, Customer! Welcome to ARDHA.


// Task 10 – Function Calling Another Function
// - A function to calculate the total price.
// - Another function to calculate a 10% discount using the first function's result.


// Function 1: Calculate total price
const calculateTotal = function(price, quantity) {
    return price * quantity;
};

// Function 2: Calculate 10% discount
const calculateDiscount = function(price, quantity) {
    let total = calculateTotal(price, quantity);

    let discount = total * 10 / 100;

    let finalPrice = total - discount;

    return finalPrice;
};

// Function calls
console.log("Total Price:", calculateTotal(500, 2));
console.log("Final Price after 10% discount:", calculateDiscount(500, 2));
