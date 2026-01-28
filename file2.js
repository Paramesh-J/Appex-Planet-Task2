function validateForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    if (name === "" || email === "" || message === "") {
        alert("All fields are required");
        return false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.com$/;
    if (!emailPattern.test(email)) {
        alert("Email must be valid and end with .com");
        return false;
    }
    document.getElementById("contactForm").style.display = "none";
    document.getElementById("todoSection").style.display = "block";

    return false; 
}

function addTask() {
    var taskInput = document.getElementById("taskInput");
    var taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    var li = document.createElement("li");
    li.textContent = taskText;

    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}
