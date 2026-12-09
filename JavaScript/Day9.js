// Coding exercises
// 1. Create a variable containing your full name and print its length.
let string = "Ishika Pal";
console.log(string.length);

// 2. Convert "ardha jewels" into uppercase.
let name = "ardhajewels";
console.log(name.toUpperCase());

// 3. Convert "JAVASCRIPT IS FUN" into lowercase.
let x = "JAVASCRIPT IS FUN";
console.log(x.toLowerCase()); 

// 4. Remove extra spaces from "   Welcome to ARDHA   ".
let s1 = "   Welcome to ARDHA   ";
console.log(s1.trim());


// 5. Check whether "Gold Earrings" contains "Gold".
let y = "Gold Earrings";
console.log(y.includes("Gold"));


// 6. Find the index of "J" in "ARDHA Jewels".
let s2 = "ARDHA Jewels";
console.log(s2.indexOf("J"));
// 7. Extract "Jewels" using slice().
console.log(s2.slice(6));


// 8. Replace "Gold" with "Silver" in "Gold Necklace".
let item = "Gold Necklace";
console.log(item.replace("Gold" , "Silver"));


// 9. Convert "HTML,CSS,JavaScript" into an array using split().
let string1 = "HTML,CSS,JavaScript";
console.log(string1.split());

// 10. Use template literals to print your name, age, and favourite programming language in one sentence.

let name = "Ishika";
let age = 22;
let language = "JavaScript";

console.log(`My name is ${name}, I am ${age} years old, and my favourite programming language is ${language}.`);
