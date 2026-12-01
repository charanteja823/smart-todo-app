
// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Display today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Save tasks
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Add task
function addTask() {

    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks();
}

// Add button click
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(function(task) {

        if (task.completed) {
            completedCount++;
        }

        let li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("done");
        }

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Task name
        let span = document.createElement("span");
        span.className = "task-name";
        span.textContent = task.name;

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {

            let updatedTask = prompt(
                "Edit your task:",
                task.name
            );

            if (updatedTask !== null && updatedTask.trim() !== "") {
                task.name = updatedTask.trim();
                saveTasks();
                displayTasks();
            }
        });

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        li.append(checkbox, span, editBtn, deleteBtn);

        taskList.appendChild(li);
    });

    // Update statistics
    document.getElementById("total").textContent = tasks.length;

    document.getElementById("completed").textContent =
        completedCount;

    document.getElementById("pending").textContent =
        tasks.length - completedCount;

    document.getElementById("taskCount").textContent =
        tasks.length + (tasks.length === 1 ? " task" : " tasks");

    // Empty message
    document.getElementById("emptyMessage").style.display =
        tasks.length === 0 ? "block" : "none";
}

// Display saved tasks when website opens
displayTasks();

