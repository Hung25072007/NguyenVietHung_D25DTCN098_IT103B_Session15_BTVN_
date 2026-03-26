let todos = [];

const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const footer = document.getElementById("footer");

function addTodo() {
  const text = input.value.trim();

  if (text === "") {
    alert("Không được để trống!");
    return;
  }

  const todo = {
    id: Date.now(),
    text,
    completed: false,
  };

  todos.push(todo);

  input.value = "";
  input.focus();

  render();
}

addBtn.onclick = addTodo;
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <input type="checkbox" ${todo.completed ? "checked" : ""} 
        onchange="toggleTodo(${todo.id})" />

      <span class="${todo.completed ? "done" : ""}">
        ${todo.text}
      </span>

      <button onclick="editTodo(${todo.id})">Sửa</button>
      <button onclick="deleteTodo(${todo.id})">Xóa</button>
    `;

    list.appendChild(li);
  });

  updateFooter();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );

  render();
}

function editTodo(id) {
  const todo = todos.find((t) => t.id === id);

  const newText = prompt("Sửa công việc:", todo.text);

  if (newText === null) return; 

  if (newText.trim() === "") {
    alert("Không được để trống!");
    return;
  }

  todo.text = newText.trim();

  render();
}

function deleteTodo(id) {
  if (!confirm("Bạn có chắc muốn xóa không?")) return;

  todos = todos.filter((todo) => todo.id !== id);

  render();
}

function updateFooter() {
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;

  footer.innerHTML = `${done} / ${total} công việc đã hoàn thành`;

  if (total > 0 && done === total) {
    const badge = document.createElement("div");
    badge.className = "badge";
    badge.innerHTML = "✔ Hoàn thành tất cả";
    footer.appendChild(badge);
  }
}