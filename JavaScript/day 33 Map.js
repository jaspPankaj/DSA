// creating a Map

let studentDetail = new Map();

// set() method
studentDetail.set("name" , "Sidhhi");
studentDetail.set("Age" , 4);
console.log(studentDetail);

//  get() method
console.log(studentDetail.get("Age"));

// has() method
console.log(studentDetail.has("color"));

// delete() method
console.log(studentDetail.delete("Age"));

// size method
console.log(studentDetail.size);

// clear method
console.log(studentDetail.clear);


// Iterating over Map
// Using for...of

let products = new Map();

products.set("Earrings", 199);
products.set("Necklace", 299);

for (let [key, value] of products) {
    console.log(key, value);
}