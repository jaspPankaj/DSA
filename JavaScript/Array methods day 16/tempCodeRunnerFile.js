let cart = [
    { item: "Earrings", price: 499 },
    { item: "Necklace", price: 799 },
    { item: "Ring", price: 299 }
];

let TotalPrice = cart.reduce((total,item)=>{
    console.log("Total = "+ total, `Item With Price = ${item.price}`);
    return total + item.price;
},0);
console.log(TotalPrice);