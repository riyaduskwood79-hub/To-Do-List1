
// Getting HTML elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


// Function to add a task

function addTask() {

    const task = taskInput.value.trim();

    // Check if input is empty

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item

    const li = document.createElement("li");

    // Create checkbox

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    // Create task text

    const span = document.createElement("span");
    span.textContent = task;
    span.className = "task-text";

    // Mark task as completed

    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed");

    });

    // Create delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "✕";
    deleteBtn.className = "delete-btn";

    // Delete task

    deleteBtn.addEventListener("click", function() {

        li.remove();

    });

    // Add elements to list item

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add list item to task list

    taskList.appendChild(li);

    // Clear input box

    taskInput.value = "";

}


// Add task when button is clicked

addBtn.addEventListener("click", addTask);


// Add task when Enter is pressed

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});
