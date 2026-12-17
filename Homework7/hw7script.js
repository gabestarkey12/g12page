const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = document.createElement("li");

    const taskDescription = document.createElement("span");
    taskDescription.textContent = taskText;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";

    completeButton.addEventListener("click", function() {
        taskDescription.classList.toggle("completed");
    });

    removeButton.addEventListener("click", function() {
        newTask.remove();
    });

    newTask.appendChild(taskDescription);
    newTask.appendChild(completeButton);
    newTask.appendChild(removeButton);

    taskList.appendChild(newTask);

    taskInput.value = "";
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});