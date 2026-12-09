let form = document.getElementById("form");

let button = document.getElementById("submit");

form.addEventListener("submit" , function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("pass").value;
    let password2 = document.getElementById("pass2").value;
    let result = document.getElementById("result");
console.log(password,password2);
    if(name === ""){
        result.innerText = "This Field can't be empty";
    }
    else if(email === ""){
        result.innerText = "Enter a valid email";
    }
    else if(password.length < 6){
        result.innerText = "Enter a longer Password";
        
    }
    else if(password !== password2){
        result.innerText = "Enter a Valid Password";
    }
    else{
        result.innerText = "Registration is Succesfully Done!";
    }

    form.reset();
} )