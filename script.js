let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTask");
let taskList = document.getElementById("taskList");

function renderTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    let li = document.createElement("li");
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.gap = "8px";
    li.style.marginBottom = "6px";

    let span = document.createElement("span");
    span.textContent = task;
    span.style.flex = "1";

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
      let newTask = prompt("Edit task:", task);
      if (newTask !== null && newTask.trim() !== "") {
        tasks[index] = newTask.trim();
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      }
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

addTaskBtn.addEventListener("click", function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let value = taskInput.value.trim();
  if (value === "") return;

  tasks.push(value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
});
taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTaskBtn.click();
  }
}); 

renderTasks();
