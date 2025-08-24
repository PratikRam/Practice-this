const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Object with methods
const TodoApp = {
    addTask: function () {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        // create <li>
        const li = document.createElement("li");
        li.textContent = taskText;

        // toggle done (use of this in event)
        li.addEventListener("click", function () {
            this.classList.toggle("done"); // <-- this = li
        });

        // delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.className = "delete";

        delBtn.addEventListener("click", function (e) {
            e.stopPropagation(); // prevent toggle
            taskList.removeChild(this.parentElement); // <-- this = button, parent = li
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
        taskInput.value = "";
    }
};

// add button click
addTask.addEventListener("click", function () {
    TodoApp.addTask(); // call method
});