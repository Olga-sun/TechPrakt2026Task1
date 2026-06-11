const input = document.getElementById("taskInput");
const button = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {
    const taskText = input.value.trim();
    if (taskText !== "") {
        const li = document.createElement("li");

        // створюємо чекбокс
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        // текст завдання
        const span = document.createElement("span");
        span.textContent = taskText;

        // при кліку на чекбокс – викреслення
        checkbox.addEventListener("change", () => {
            span.classList.toggle("done", checkbox.checked);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        list.appendChild(li);

        input.value = "";
    }
});
