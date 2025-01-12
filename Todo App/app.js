const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

addButton.addEventListener("click", () => {
  const taskText = todoInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "todo-item";

  listItem.innerHTML = `
                <span>${taskText}</span>
                <div>
                    <button class="btn btn-success btn-sm complete-btn">Complete</button>
                    <button class="btn btn-danger btn-sm delete-btn">Delete</button>
                </div>
            `;

  listItem.querySelector(".complete-btn").addEventListener("click", () => {
    listItem.classList.toggle("completed");
  });

  listItem.querySelector(".delete-btn").addEventListener("click", () => {
    listItem.remove();
  });

  todoList.appendChild(listItem);
  todoInput.value = "";
});

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addButton.click();
  }
});
