/**
 * Array to track tasks.
 * Each task is an object: { text: string, completed: boolean }
 * @type {Array<{text: string, completed: boolean}>}
 */
var tasks = [];

/**
 * Creates a task list item with delete and complete functionality.
 * @param {Object} task - Task object.
 * @param {number} index - Index of the task in the tasks array.
 * @returns {HTMLLIElement} The list item element.
 */
function createTaskListItem(task, index) {
    var listItem = document.createElement("li");
    listItem.textContent = task.text;
    if (task.completed) {
        listItem.classList.add("completed");
    }

    // Toggle completed state when clicked
    listItem.addEventListener("click", function() {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        updateTaskList();
    });

    // Delete button
    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function(e) {
        e.stopPropagation();
        tasks.splice(index, 1);
        saveTasks();
        updateTaskList();
    });
    listItem.appendChild(deleteButton);

    return listItem;
}

/**
 * Updates the task list display in the DOM.
 */
function updateTaskList() {
    var taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach(function(task, index) {
        taskList.appendChild(createTaskListItem(task, index));
    });
}

/**
 * Saves the tasks array in localStorage.
 */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/**
 * Loads tasks from localStorage and updates the task list.
 */
function loadTasks() {
    var storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    updateTaskList();
}

/**
 * Adds a new task to the tasks array and updates the display.
 * @param {string} taskText - The text of the task to add.
 */
function addTask(taskText) {
    tasks.push({ text: taskText, completed: false });
    saveTasks();
    updateTaskList();
}

/**
 * Event listener for the Add button.
 */
document.getElementById("addTaskButton").addEventListener("click", function() {
    var taskInput = document.getElementById("taskInput");
    var taskText = taskInput.value.trim();

    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = "";
    }
});

/**
 * Loads tasks when the page content is loaded.
 */
window.addEventListener("DOMContentLoaded", loadTasks);