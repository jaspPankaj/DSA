// Q21. Simple callback
// Create two functions:
// - greet(name) prints "Hello " + name.
// - processUser(callback) calls the callback with "Ishika".
// Call processUser(greet).
// Expected output:
// Hello Ishika

function greet(name){
    console.log("Hello " + name);
}
function processUser(callback){
    callback("Ishika");
}
processUser(greet);

// Q22. Calculator using callbacks
// Create a function calculate(a, b, callback).
// Create three separate functions:
// - add(a,b)
// - subtract(a,b)
// - multiply(a,b)
// Pass these functions as callbacks to calculate().
// Expected:
// calculate(10,5,add);      // 15
// calculate(10,5,subtract); // 5
// calculate(10,5,multiply); // 50
function calculate(a, b, callback){
    console.log(callback(a,b));
}
function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
calculate(10,5,add);      // 15
calculate(10,5,subtract); // 5
calculate(10,5,multiply);

// Q23. Callback with conditions
// Create a function checkNumber(num, callback).
// - If the number is positive, call the callback with "Positive".
// - If negative, call it with "Negative".
// - If zero, call it with "Zero".

function checkStatus(status){
    console.log(status);
}

function checkNumber(num, callback){
    if(num==0){
        return callback("zero");
    } else if(num >=0)
    {
        return callback("Postive");
    }
    else{
       return callback("Negative");
    }
}
checkNumber(0,checkStatus);
checkNumber(5,checkStatus);
checkNumber(-9,checkStatus);

// Create a callback function that prints the received message.
// B. Higher-Order Functions
// Q24. Function as an argument
// Create a function operate(num, callback) that accepts a number and another function.
// Create two functions:
// double(num)
// square(num)
// Expected:
// operate(5, double); // 10
// operate(5, square); // 25
function operate(num, callback){
    console.log(callback(num));
}

function double(num){
    return num *2;
}

function square(num){
    return num *num;
}

operate(5, double); 
operate(5, square);


// Q25. Function returning another function
// Create a function multiplier(factor).
// It should return another function that multiplies a number by the given factor.
// Expected:
// const double = multiplier(2);
// const triple = multiplier(3);
// console.log(double(5)); // 10
// console.log(triple(5)); // 15
 
function multiplier(factor){
    return function(num){
        return factor*num;
    } 
}
const double = multiplier(2);
const triple = multiplier(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15


// C. Nested Functions
// Q26. Access parent variables
// Create an outer function userDetails().
// Inside it:
// - Declare name = "Ishika".
// - Create an inner function showName().
// - Print the name inside the inner function.
// Call the inner function from the outer function.

// Q27. Nested calculation
// Create a function calculateTotal(price, tax).
// Inside it, create another function calculateTax() that calculates the tax amount.
// Return the final price including tax.
// Example:
// calculateTotal(1000, 18); // 1180


// D. Closures
// Q28. Counter using closure
// Create a function createCounter().
// - Declare count = 0.
// - Return an inner function.
// - Each time the inner function is called, increment count and return it.
// Expected:
// const counter = createCounter();
// console.log(counter()); // 1
// console.log(counter()); // 2
// console.log(counter()); // 3


// Q29. Private variable using closure
// Create a function bankAccount(initialBalance).
// It should return an object containing three methods:
// - deposit(amount) – adds money.
// - withdraw(amount) – subtracts money if sufficient balance exists.
// - getBalance() – returns the current balance.
// Example:
// const account = bankAccount(1000);
// account.deposit(500);
// account.withdraw(200);
// console.log(account.getBalance()); // 1300
// The balance should not be directly accessible or modifiable from outside the function.

// Q30. Closure challenge
// Predict the output and explain why:
// function outer(){
//     let count = 10;
//     return function(){
//         count += 5;
//         console.log(count);
//     };
// }
// const result = outer();
// result();
// result();
// result();