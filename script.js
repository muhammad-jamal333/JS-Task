var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

var tasks = [];

function addTask() {

    var task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
    }
    else {
        tasks[tasks.length] = task;

        taskInput.value = "";

        showTasks();
    }
}

function showTasks() {

    taskList.innerHTML = "";

    for (var i = 0; i < tasks.length; i++) {

        var item = document.createElement("li");

        item.innerHTML = tasks[i] +
            " <button onclick='editTask(" + i + ")'>Edit</button>" +
            " <button onclick='removeTask(" + i + ")'>Delete</button>";

        taskList.appendChild(item);
    }
}

function editTask(index) {

    var newTask = prompt("Edit your task:", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index] = newTask.trim();

        showTasks();
    }
}

function removeTask(index) {

    tasks.splice(index, 1);

    showTasks();
}

function clearAllTasks() {

    tasks.length = 0;

    showTasks();
}