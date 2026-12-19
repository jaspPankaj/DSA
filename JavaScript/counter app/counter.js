let x = 0;
let number = document.getElementById("number");
let increase = document.getElementById("plus");
let decrese = document.getElementById("minus");
let reset = document.getElementById("reset");
let save = document.getElementById("save");
let load = document.getElementById("load");

increase.addEventListener("click" , () => {

x++;
number.innerHTML = x;

});


decrese.addEventListener("click" , () => {

x--;
number.innerHTML = x;

});


reset.addEventListener("click" , () => {

x=0;
number.innerHTML = x;

});

save.addEventListener("click" , () => {

localStorage.setItem("number" , x);

});


load.addEventListener("click" , () => {

 x = localStorage.getItem("number");
    
number.innerHTML = x;
});

