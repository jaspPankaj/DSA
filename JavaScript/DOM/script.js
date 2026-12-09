// Create an HTML heading with ID heading. Change its text using JavaScript.

let newH = document.getElementById("heading");
newH.innerText = "HTML Found";
console.log(newH);

// Create a paragraph with ID description. Change its text to "Learning DOM Manipulation".
let newP = document.getElementById("description");
newP.innerText = "Learning DOM Manipulation";

// Create a button that changes a heading's colour to red when clicked.
let buttClick = document.getElementById("butt");
buttClick.addEventListener("click" , function(){
    
    newH.style.color = "red";
    
    // Create a button that changes the webpage background colour.
    let body = document.querySelector("body");
    body.style.backgroundColor = "pink";
})


// Create an input field and display whatever the user types inside a paragraph.
let userT = document.getElementById("userText");
let button2 = document.getElementById("butt");
button2.addEventListener("click" , function(){
    newP.innerText = userT.value;
})


// Create two buttons: one to hide a message and another to show it.
let hide1 = document.getElementById("hide");
let show1 = document.getElementById("show");

hide1.addEventListener("click" , function(){
    newP.style.display = "none";
})

show1.addEventListener("click" , function(){
    newP.style.display = "block";
})


// Use querySelectorAll() to select three paragraphs and change their text colour.
let para = document.querySelectorAll("p");
para.forEach(function(p) {
    p.style.color = "blue";
});



// Create a product card with a name and price. Change both when a button is clicked.
let card = document.getElementById("card");
let cardbutton = document.getElementById("cardbutton");
cardbutton.addEventListener("click", function(){
   let price = document.getElementById("price");
   price.innerText = "Price : 180 Rs";
})


// Create a discount button that reduces a product's price by 10%.