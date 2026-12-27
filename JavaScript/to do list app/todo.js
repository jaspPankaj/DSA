
let newTask = document.getElementById("newTask");
let add = document.getElementById("addButton");
let listOfTask = document.getElementById("listOfTask");
let clearButton = document.getElementById("clearButton");

let Tasks = [];
add.addEventListener("click" , () => {

    if(newTask.value === ""){
        alert("add a valid task");
        return;
    }

    let task = newTask.value;
    Tasks.push(task);

    newTask.value = "";
    saveTask();
    displayTask();
});

    



function saveTask(){
    let Task = JSON.stringify(Tasks);
    localStorage.setItem("taskKey" , Task);
    console.log(Task);
    displayTask();
} 

function displayTask(){
    let html = "";
    for(let i = Tasks.length - 1; i >= 0; i--){
        html += `<li>${Tasks[i]}</li> <button onClick = removeTask(${i}) style="background-color: rgb(0, 242, 255); width: 80px; height: 50px;" >Remove</button>`;
    }

    listOfTask.innerHTML = html;
}

function removeTask(i){
         Tasks.splice(i,1);
         saveTask();
}


clearButton.addEventListener("click" , () => {
    Tasks = [];
    saveTask();
});

function loadTask(){
  let finalData =  localStorage.getItem("taskKey");
   Tasks = JSON.parse(finalData);
   displayTask(); 
}

loadTask();