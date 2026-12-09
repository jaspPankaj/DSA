// 1. Print numbers from 1 to 50 using a for loop.
for(let i = 1; i <= 50; i++){
    console.log(i);
}


// 2. Print all even numbers between 1 and 100.
for(let i = 1; i<= 100; i++){
    if(i % 2 == 0){
        console.log(i);
    }
}

// 3. Print the multiplication table of 7.
for(let i = 1; i <= 10; i++){
    console.log(i*7);
}


// 4. Calculate the sum of numbers from 1 to 100.

let sum = 0;
for(let i = 1; i <= 100; i++){
    sum += i;
}
console.log("Total sum:", sum);

// 5. Print numbers from 10 to 1 in reverse order.

for(let i = 10; i>=1; i--){
    console.log(i);
}

// 6. Find the factorial of 5 using a loop. (Hint: 5! = 5 × 4 × 3 × 2 × 1)

let fact = 1;

for(let i = 5; i >= 1; i--){
    fact = fact * i;
}

console.log("Factorial:", fact);

// 7. Print this pattern:
// *
// **
// ***
// ****
// *****

for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}


// 8. Print numbers from 1 to 10, but skip 5 using continue.
for(let i = 1; i <= 10; i++){

    if(i == 5){
        continue;
    }
    console.log(i);
    
}


// 9. Print numbers from 1 to 10, but stop when the number reaches 6 using break.
for(let i = 1; i <= 10; i++){

    if(i == 6){
        break;
    }
    console.log(i);
    
}
