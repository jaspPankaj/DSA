// Set method

let sizesAvailable = new Set([26 , 28 , 30 , 32 , 28 , 30]);

// add(value) method
sizesAvailable.add(36);

console.log(sizesAvailable);

// has(value)  method
console.log(sizesAvailable.has(44));


console.log(sizesAvailable.delete(30));

// size method
console.log(sizesAvailable.size);

// Iterating over Set
// Using for...of:
let fruits = new Set(["Apple", "Mango", "Banana"]);

for (let fruit of fruits) {
    console.log(fruit);
}