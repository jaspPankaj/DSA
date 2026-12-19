let x = 0;
let increase = document.getElementById("plus");
let number = document.getElementById("number");
let decrese = document.getElementById("minus");
let reset = document.getElementById("reset");

increase.addEventListener("click" , (x , number) => {
x++;
// number.innerHTML = x;
console.log(x);
});

increase.onclick();

