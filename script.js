// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let message =
    document.getElementById("message").value.trim();

    let error =
    document.getElementById("error");

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "" || email === "" || message === ""){

        error.style.color = "red";
        error.innerText = "All fields are required!";
        return;
    }

    if(!emailPattern.test(email)){

        error.style.color = "red";
        error.innerText = "Please enter a valid email!";
        return;
    }

    error.style.color = "green";
    error.innerText = "Form Submitted Successfully!";

    document.getElementById("contactForm").reset();
});


// To-Do List

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let task =
    taskInput.value.trim();

    if(task === ""){

        alert("Please enter a task.");
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector(".delete-btn")
    .addEventListener("click", function(){

        li.remove();

    });

    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
}


// Add task using Enter key

document
.getElementById("taskInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        e.preventDefault();
        addTask();
    }
});