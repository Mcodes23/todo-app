export function saveTodos(todos) {
  localStorage.setItem("Todos", JSON.stringify(todos));
  return todos;
}

export function loadTodos() {
  const data = localStorage.getItem("Todos");
  return data ? JSON.parse(data) : [];
}

export function clearTodos() {
  localStorage.removeItem("Todos");
  return [];
}
