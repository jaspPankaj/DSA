// Question 1 – Create your first function
// Create a function named greet() that prints:
// Hello, JavaScript!
// Call the function three times.

function greet(){
    console.log("Hello, JavaScript!");
}
greet();
greet();
greet();


// Question 2 – Function with parameters
// Create a function introduce(name) that accepts a person's name and prints:
// Hello Ishika, welcome to JavaScript!
// Try calling it with three different names.

function introduce(name){
    console.log(`Hello ${name}, welcome to JavaScript!`)
}
introduce("Ishika");
introduce("Pankaj");
introduce("Yashika");


// Question 3 – Add two numbers
// Create a function add(a, b) that returns the sum of two numbers.
// Example:
// console.log(add(10, 20)); // 30
// console.log(add(5, 15));  // 20

function add(a,b){
    return a+b;
}
console.log(add(10,20));


// Question 4 – Return vs console.log
// Create a function multiply(a, b) that returns the multiplication of two numbers.
// Store the returned value inside a variable and print it.

const multiply = (a,b) => {
    let result = a*b;
          return result;
        
}
let answer = multiply(2,5);
console.log(answer);


// Question 5 – Check even or odd
// Create a function checkEvenOdd(num).
// Expected output:
// 10 is Even
// 7 is Odd

function checkEvenOdd(num){
    if(num % 2 === 0){
        return num + " is Even";
    }
    else{
        return num + " is Odd";
    }
}
console.log(checkEvenOdd(87));


// Q6. Find the largest number
// Create findLargest(a, b, c). Return the largest number without using Math.max().

function findLargest(a, b, c){
    if(a >= b && a >= c){
        return a;
    }
    else if(b >= a && b >= c){
        return b;
    }
    else{
        return c;
    }
}
console.log(findLargest(2,8,0));

// Q7. Calculate square
// Create square(num) that returns the square of a number.
const square = (num) => num*num;
console.log(square(6));


// Q8. Calculate factorial
// Create factorial(num) using a loop. Example: factorial(5) = 120.
function factorial(num){
    let result = 1;
    for(let i = 1; i <= num; i++){
        result = result * i;
    }

    return result;
}
console.log(factorial(5)); 

// Q9. Count characters
// Create countCharacters(str) that returns the length of a string.
function countCharacters(str){
    // let count = 0;
    // while(str == ""){
    //     count++;
    // }
    // return count;
    let result = str.length;
    return result;
}
console.log(countCharacters("ishika"));

// Q10. Temperature converter
// Create celsiusToFahrenheit(celsius) using F = (C × 9/5) + 32.

function celsiusToFahrenheit(celsius){
    let Fah = (celsius * 9/5) + 32;
    return Fah;
}
console.log(celsiusToFahrenheit(23));