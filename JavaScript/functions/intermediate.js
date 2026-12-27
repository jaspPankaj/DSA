// A. Function Expressions
// Q11. Convert function declaration into function expression.
// Convert this function into a function expression:
// function subtract(a,b){
//     return a-b;
// }
// console.log(subtract(20,5));
// Expected output: 15

let subtract = function(a,b){
    return a-b;
}
console.log(subtract(20,5));

// Q12. Function expression with conditions
// Create a function expression named checkAge that:
// - Accepts age as a parameter.
// - Returns "Eligible" if age is 18 or above.
// - Returns "Not Eligible" otherwise.
// Test it with 15, 18 and 25.

const checkAge = function(age){
    if(age >= 18){
        return "Eligible";
    }
    else{
        return "Not Eligible";
    }
}
console.log(checkAge(15));
console.log(checkAge(18));
console.log(checkAge(25));


// B. Arrow Functions
// Q13. Convert into arrow function
// Convert this function into an arrow function:
// function cube(num){
//     return num*num*num;
// }

const cube = (num) => num*num*num;
console.log(cube(5));

// Q14. Arrow function with multiple conditions
// Create an arrow function checkNumber(num) that returns:
// - "Positive" if number is greater than 0.
// - "Negative" if number is less than 0.
// - "Zero" if number is 0.
const checkNumber = (num) =>{
    if(num > 0){
        return "Positive";
    }
    else if(num < 0){
        return "Negative";
    }
    else{
        return 0;
    }
}
console.log(checkNumber(0));

// Q15. Find the average

// Create an arrow function average(a,b,c) that returns the average of three numbers.
// Example:
// average(10,20,30); // 20

average = (a,b,c) => (a+b+c)/3;
console.log(average(-10,-20,-30));

// Q16. Default username
// Create a function createUser(name, role).
// Default values:
// - name = "Guest"
// - role = "User"
// Expected outputs:
// createUser("Ishika", "Admin");
// // Ishika is Admin
// createUser("Pankaj");
// // Pankaj is User

// createUser();
// // Guest is User
function createUser(name = "Guest" , role = "User"){
    return  `${name} is ${role}`;
}
console.log(createUser("Ishika", "Admin"));
console.log(createUser());
console.log(createUser("Pankaj","love"));

// Q17. Calculate discount
// Create a function calculatePrice(price, discount = 10).
// It should calculate the final price after applying the discount percentage.
// Example:
// calculatePrice(1000);    // 900
// calculatePrice(1000,20); // 800
function calculatePrice(price, discount = 10){
    return price - (price * discount/100);
} 
console.log(calculatePrice(1000));
console.log(calculatePrice(1000,20));

// D. Rest Parameters
// Q18. Sum all numbers
// Create a function sumAll(...numbers) that accepts any number of arguments and returns their sum.
// sumAll(10,20);       // 30
// sumAll(1,2,3,4,5);  // 15

function sumAll(...numbers){
    let sum = 0;
    for(let num of numbers){
        sum += num;
    }
    
    return sum;
}
console.log(sumAll(10,20));
console.log(sumAll(1,2,3,4,5));

// Q19. Find the largest number using rest parameters
// Create a function findMax(...numbers) that returns the largest number.
// Do not use Math.max().
// Example:
// findMax(10,50,20,80,30); // 80
function findMax(...numbers){
    let largest = numbers[0];
    for(let num of numbers){
        if(num >= largest){
            largest = num;
        }
    }
    return largest;
}
console.log(findMax(10,50,20,80,30));

// E. Scope
// Q20. Understand local and global scope
// Predict the output:
// let x = 10;
// function first(){
//     let x = 20;
//     function second(){
//         let x = 30;
//         console.log(x);
//     }
//     second();
//     console.log(x);
// }
// first();
// console.log(x);
// Explain why each value is printed.

// we get 30 first , because we declare x = 30 in second function and then it will print 20 because x = 20 . and then it take global value of x that is 10