// Create these three files:
// 1. products.js
// 2. discount.js
// 3. module.js
// Your tasks:
// - Export a product name and price from products.js.
// - Export a default function from discount.js that calculates a 20% discount.
// - Import everything into module.js.
import {name, price} from "./product.js";
import discountedPrice from "./discount.js";


// - Print the product name, original price, discount amount and final price.
console.log(`Product Name : ${name} , Orignal price ${price} and discounted Price will be ${discountedPrice(price).toFixed(2)}`);

