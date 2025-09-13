function displayTodo(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function() {
    li.remove();
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.filter(todo => todo !== text);
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  li.appendChild(deleteBtn);
  document.getElementById("todoList").appendChild(li);
}
