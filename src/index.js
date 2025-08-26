import "./css/style.css";
import todo from "./modules/todo";
import { renderLayout } from "./modules/dom";
import { saveTodos, loadTodos, clearTodos } from "./modules/storage";

const task1 = todo("Buy milk", "2 liters of fresh milk", "2025-08-22", "high");
console.log("New Task:", task1);

saveTodos([task1]);

const storedTodos = loadTodos();
console.log("Stored Todos:", storedTodos);

clearTodos();
console.log("After Clear:", loadTodos());

renderLayout();
