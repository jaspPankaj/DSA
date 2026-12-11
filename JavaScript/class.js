// Exercise 1 – Create a Student class

// Create a class Student with:
// - name
// - age
// - course
// Create two student objects and print their details.
class Student {
    constructor(name , age , course){
        this.name = name;
        this.age = age;
        this.course = course;
    }
} 
let student1 = new Student("Ishika" , 22 , "JavaScript");
let student2 = new Student("Pankaj" , 35 , "Revision of JavaScript");
console.log(student1);
console.log(student2);

// Exercise 2 – Create a Product class

// Create a class Product with:
// - name
// - price
// Add a method called applyDiscount() that reduces the price by 20%.


class Product{
    constructor(name , price){
        this.name = name;
        this.price = price;
    }

    applyDiscount(price){
        let discountPrice = price - (price*0.2) ;
        console.log(discountPrice);
    }
}

let product1 = new Product("Shiv-Shakti" , 299);
console.log(product1);
product1.applyDiscount(product1.price);


// Exercise 3 – Inheritance

// Create:
// - Parent class: Product
// - Child class: Jewellery
// Add a material property to Jewellery and inherit the name and price from Product.

class Jewellery extends Product{
    constructor(name , price , material){
        super(name , price);
        this.material = material;
    }
}

let jewellery = new Jewellery("Mayura" , 199 , "Alloy");
console.log(jewellery);