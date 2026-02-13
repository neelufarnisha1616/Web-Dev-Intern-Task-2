const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Left side (checkbox + task text)
    const taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;

    // Mark task complete
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed");
    });

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    // Delete button
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
}
