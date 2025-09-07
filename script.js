const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", () => {
  const taskText = todoInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "×";
  deleteBtn.classList.add("deleteBtn");

  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  todoInput.value = "";

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    todoList.removeChild(li);
  });
});

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});
