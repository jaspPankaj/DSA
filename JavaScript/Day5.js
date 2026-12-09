//  Day 5 Homework

// Task 1: Even or Odd
// Create a program that checks whether a number is even or odd using the modulus operator and an if...else statement.
let x = 246890;
if(x % 2 == 0){
    console.log("Number is Even");
}
else{
    console.log("Number is Odd.");
}


// Task 2: Voting Eligibility
// Create a program that checks someone's age.
// - Age 18 or above → Eligible.
// - Below 18 → Not eligible.

let age = 12;
if(age >= 18){
    console.log("Eligible");
}
else{
    console.log("Not Eligible");
}


// Task 3: Grade Calculator
// Create a program using if...else if...else.
// - 90–100 → Grade A
// - 75–89 → Grade B
// - 50–74 → Grade C
// - Below 50 → Fail
// - Below 0 or above 100 → Invalid marks

let num = 190;
if(num <=  100){
    console.log("Grade A");
}
else if(num <= 89){
    console.log("Grade B");
}
else if(num <= 74){
    console.log("Grade C");
}
else if(num < 50){
    console.log("Fail");
}
else{
    console.log("Invalid Marks");
}


// Task 4: Positive, Negative or Zero
// Check whether a given number is positive, negative or zero.


let x = -3;

if (x > 0) {
    console.log("Positive number");
}
else if (x < 0) {
    console.log("Negative number");
}
else {
    console.log("Zero");
}
