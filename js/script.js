
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const completedBtn = document.getElementById("completedBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            updateDashboardStats();
        }

       


       
        // Complete task
        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {

            const newText = prompt("Edit your task:", task.text);

            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                displayTasks();
            }
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(t) {
                return t !== task;
            });

            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    // Count remaining tasks
    const remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    taskCount.textContent = `Remaining tasks: ${remaining}`;
}

// Add task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
}





// Filter events
if (allBtn && pendingBtn && completedBtn) {

    allBtn.addEventListener("click", function() {
        currentFilter = "all";
        displayTasks();
        updateActiveFilter();
    });

    pendingBtn.addEventListener("click", function() {
        currentFilter = "pending";
        displayTasks();
        updateActiveFilter();
    });

    completedBtn.addEventListener("click", function() {
        currentFilter = "completed";
        displayTasks();
        updateActiveFilter();
    });
}





// Add button event
if (addBtn) {
    addBtn.addEventListener("click", addTask);
};



// Initial display
displayTasks();

function updateActiveFilter() {
    if (!allBtn || !pendingBtn || !completedBtn) return;

    allBtn.classList.toggle("active", currentFilter === "all");
    pendingBtn.classList.toggle("active", currentFilter === "pending");
    completedBtn.classList.toggle("active", currentFilter === "completed");
}

updateActiveFilter();




// Dashboard statistics
function updateDashboardStats() {
    const totalElement = document.getElementById("totalTasks");
    const completedElement = document.getElementById("completedTasks");
    const pendingElement = document.getElementById("pendingTasks");

    // Stop if we are not on the dashboard
    if (!totalElement || !completedElement || !pendingElement) {
        return;
    }

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalElement.textContent = total;
    completedElement.textContent = completed;
    pendingElement.textContent = pending;
}
