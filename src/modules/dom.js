import logoPath from "../asset/logo.png";
import editPath from "../asset/edit.png";
import deletePath from "../asset/bin.png";
import { saveTodos, loadTodos } from "./storage";
import todo from "./todo";

const todoContainer = document.getElementById("app");

function renderHeader() {
  const header = document.createElement("header");

  const title = document.createElement("h1");
  title.textContent = "My Todo";

  const logo = document.createElement("img");
  logo.src = logoPath;
  logo.alt = "App Logo";

  header.append(title, logo);
  return header;
}

function renderQuickAdd() {
  const div = document.createElement("div");
  div.classList.add("input-wrapper");
  const inputContainer = document.createElement("div");
  inputContainer.classList.add("row");

  const inputElem = document.createElement("input");
  inputElem.type = "text";
  inputElem.id = "input-box";
  inputElem.placeholder = "Add your task";

  const addTaskBtn = document.createElement("button");
  addTaskBtn.textContent = "Add Task";

  const errorMsg = document.createElement("div");
  errorMsg.classList.add("error-message");

  const listContainer = document.createElement("ul");
  listContainer.classList.add("list-container");
  listContainer.id = "list-container";

  inputContainer.append(inputElem, addTaskBtn);
  div.append(inputContainer, errorMsg, listContainer);

  const todos = loadTodos();
  todos.forEach((t) => renderTodoItem(t, listContainer));

  addTaskBtn.addEventListener("click", () => {
    if (inputElem.value === "") {
      errorMsg.textContent = "please add a task!";
      return;
    }
    errorMsg.textContent = "";

    const todos = loadTodos();

    // ✅ use factory to create consistent todo object
    const newTodo = {
      id: Date.now(),
      completed: false,
      ...todo(inputElem.value, "", "", "low", "", []),
    };

    todos.push(newTodo);
    saveTodos(todos);

    renderTodoItem(newTodo, listContainer);

    inputElem.value = "";

    const taskFormSection = document.getElementById("taskFormSection");
    taskFormSection.classList.remove("hidden");
    taskFormSection.dataset.editingId = newTodo.id;
    document.getElementById("title").value = newTodo.title;
  });

  inputElem.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTaskBtn.click();
  });

  window.addEventListener("storage", () => {
    const listContainer = document.getElementById("list-container");
    listContainer.innerHTML = "";
    loadTodos().forEach((t) => renderTodoItem(t, listContainer));
  });

  return div;
}

function renderTodoItem(todo, listContainer) {
  const li = document.createElement("li");
  li.dataset.id = todo.id;

  const taskText = document.createElement("span");
  taskText.textContent = todo.title;
  if (todo.completed) {
    li.classList.add("checked");
  }

  const checkIcon = document.createElement("span");
  checkIcon.classList.add("check-icon");

  checkIcon.addEventListener("click", () => {
    li.classList.toggle("checked");
    todo.completed = li.classList.contains("checked");

    const todos = loadTodos();
    const idx = todos.findIndex((t) => t.id === todo.id);
    todos[idx] = todo;
    saveTodos(todos);
  });

  const editContainer = document.createElement("div");
  editContainer.classList.add("task-additions");

  const detailsBtn = document.createElement("button");
  detailsBtn.classList.add("details-btn");
  detailsBtn.textContent = "Details";
  detailsBtn.addEventListener("click", () => {
    const taskDetailsSection = document.getElementById("taskDetailsSection");

    if (
      !taskDetailsSection.classList.contains("hidden") &&
      taskDetailsSection.dataset.taskId === String(todo.id)
    ) {
      taskDetailsSection.classList.add("hidden");
      taskDetailsSection.dataset.taskId = "";
      return;
    }

    const todos = loadTodos();
    const freshTodo = todos.find((t) => t.id === todo.id) || todo;

    taskDetailsSection.classList.remove("hidden");
    taskDetailsSection.dataset.taskId = freshTodo.id;

    document.getElementById("detailsTitle").textContent =
      freshTodo.title || "Untitled";
    document.getElementById("detailsDescription").textContent =
      freshTodo.description || "No description";
    document.getElementById("detailsDueDate").textContent =
      freshTodo.dueDate || "Not set";
    document.getElementById("detailsPriority").textContent =
      freshTodo.priority || "Low";
    document.getElementById("detailsNotes").textContent = freshTodo.notes || "";
  });

  const updateImg = document.createElement("img");
  updateImg.src = editPath;
  updateImg.alt = "Edit icon";
  updateImg.width = 24;
  updateImg.height = 26;

  updateImg.addEventListener("click", () => {
    const taskFormSection = document.getElementById("taskFormSection");
    taskFormSection.classList.remove("hidden");
    taskFormSection.dataset.editingId = todo.id;

    document.getElementById("title").value = todo.title;
    document.getElementById("description").value = todo.description || "";
    document.getElementById("dueDate").value = todo.dueDate || "";
    document.getElementById("priority").value = todo.priority || "low";
    document.getElementById("notes").value = todo.notes || "";

    const checklistItems = document.getElementById("checklistItems");
    checklistItems.innerHTML = "";

    (todo.checklist || []).forEach((item) => {
      const savedWrapper = document.createElement("div");
      savedWrapper.classList.add("checklist-item");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.completed;
      checkbox.id = `chk-${Date.now()}`;

      const label = document.createElement("label");
      label.setAttribute("for", checkbox.id);
      label.textContent = item.text;

      if (item.completed) label.classList.add("completed");

      savedWrapper.append(checkbox, label);
      checklistItems.appendChild(savedWrapper);

      checkbox.addEventListener("change", () => {
        label.classList.toggle("completed", checkbox.checked);
      });
    });
  });

  const deleteImg = document.createElement("img");
  deleteImg.src = deletePath;
  deleteImg.alt = "trash icon";
  deleteImg.width = 24;
  deleteImg.height = 26;

  deleteImg.addEventListener("click", () => {
    li.remove();

    let todos = loadTodos();
    todos = todos.filter((t) => t.id !== todo.id);
    saveTodos(todos);
  });

  editContainer.append(detailsBtn, updateImg, deleteImg);
  li.append(checkIcon, taskText, editContainer);
  listContainer.appendChild(li);
}

function renderTaskDetails() {
  const taskDetailsSection = document.createElement("section");
  taskDetailsSection.id = "taskDetailsSection";
  taskDetailsSection.classList.add("hidden", "details-section");

  const title = document.createElement("h2");
  title.id = "detailsTitle";

  const description = document.createElement("p");
  description.innerHTML = "<strong>Description:</strong> ";
  const descSpan = document.createElement("span");
  descSpan.id = "detailsDescription";
  description.appendChild(descSpan);

  const dueDate = document.createElement("p");
  dueDate.innerHTML = "<strong>Due:</strong> <span id='detailsDueDate'></span>";

  const priority = document.createElement("p");
  priority.innerHTML =
    "<strong>Priority:</strong> <span id='detailsPriority'></span>";

  const notes = document.createElement("p");
  notes.innerHTML = "<strong>Notes:</strong> ";
  const notesSpan = document.createElement("span");
  notesSpan.id = "detailsNotes";
  notes.appendChild(notesSpan);

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "Close";
  closeBtn.classList.add("close-btn");
  closeBtn.addEventListener("click", () => {
    taskDetailsSection.classList.add("hidden");
    taskDetailsSection.dataset.taskId = "";
  });

  taskDetailsSection.append(
    title,
    description,
    dueDate,
    priority,
    notes,
    closeBtn
  );
  return taskDetailsSection;
}

function renderTaskForm() {
  const taskFormSection = document.createElement("section");
  taskFormSection.id = "taskFormSection";
  taskFormSection.classList.add("hidden");
  const formElem = document.createElement("form");
  formElem.id = "taskForm";

  // Title
  formElem.appendChild(
    createField("Title:", "text", { id: "title", required: true })
  );

  // Description
  formElem.appendChild(
    createField("Description:", "textarea", { id: "description" })
  );

  // Due Date
  formElem.appendChild(createField("Due Date:", "date", { id: "dueDate" }));

  // Priority
  const priorityLabel = document.createElement("label");
  priorityLabel.textContent = "Priority: ";
  const select = document.createElement("select");
  select.id = "priority";
  ["low", "medium", "high"].forEach((level) => {
    const option = document.createElement("option");
    option.value = level;
    option.textContent = level.charAt(0).toUpperCase() + level.slice(1);
    select.appendChild(option);
  });
  priorityLabel.appendChild(select);
  formElem.appendChild(priorityLabel);

  // Notes
  formElem.appendChild(createField("Notes:", "textarea", { id: "notes" }));

  // Checklist
  const checklistContainer = document.createElement("div");
  checklistContainer.id = "checklistContainer";

  const checklistLabel = document.createElement("label");
  checklistLabel.textContent = "Checklist: ";

  const checklistItems = document.createElement("div");
  checklistItems.id = "checklistItems";

  const addCheckListItemBtn = document.createElement("button");
  addCheckListItemBtn.type = "button";
  addCheckListItemBtn.id = "addChecklistItem";
  addCheckListItemBtn.textContent = "Add Item";

  addCheckListItemBtn.addEventListener("click", () => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("checklist-input");

    const row = document.createElement("div");
    row.classList.add("checklist-row");

    const itemInput = document.createElement("input");
    itemInput.type = "text";
    itemInput.placeholder = "Enter checklist item";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.textContent = "✔";

    row.append(itemInput, saveBtn);

    const errorMsg = document.createElement("div");
    errorMsg.classList.add("error-message");

    wrapper.append(row, errorMsg);
    checklistItems.appendChild(wrapper);

    saveBtn.addEventListener("click", () => {
      const text = itemInput.value.trim();

      if (!text) {
        errorMsg.textContent = "Please enter a checklist item.";
        return;
      }

      errorMsg.textContent = "";

      const savedWrapper = document.createElement("div");
      savedWrapper.classList.add("checklist-item");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `chk-${Date.now()}`;

      const label = document.createElement("label");
      label.setAttribute("for", checkbox.id);
      label.textContent = text;

      savedWrapper.append(checkbox, label);
      wrapper.replaceWith(savedWrapper);

      checkbox.addEventListener("change", () => {
        label.classList.toggle("completed", checkbox.checked);
      });
    });
  });

  checklistContainer.append(
    checklistLabel,
    checklistItems,
    addCheckListItemBtn
  );

  const submitBtn = document.createElement("button");
  submitBtn.type = "button";
  submitBtn.textContent = "Save Task";
  submitBtn.addEventListener("click", () => {
    const todos = loadTodos();
    const idx = todos.findIndex(
      (t) => t.id === parseInt(taskFormSection.dataset.editingId)
    );

    if (idx !== -1) {
      const checklistItems = Array.from(
        document.querySelectorAll("#checklistItems .checklist-item")
      ).map((item) => {
        const checkbox = item.querySelector("input[type='checkbox']");
        const label = item.querySelector("label");
        return {
          text: label.textContent,
          completed: checkbox.checked,
        };
      });

      todos[idx] = {
        ...todos[idx],
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        notes: document.getElementById("notes").value,
        checklist: checklistItems,
      };

      saveTodos(todos);
    }

    taskFormSection.classList.add("hidden");
  });

  formElem.append(checklistContainer, submitBtn);
  taskFormSection.appendChild(formElem);

  return taskFormSection;
}

function createField(labelText, elementType, attributes = {}) {
  const label = document.createElement("label");
  label.textContent = labelText + " ";

  let field;
  if (elementType === "textarea" || elementType === "select") {
    field = document.createElement(elementType);
  } else {
    field = document.createElement("input");
    field.type = elementType;
  }

  for (let key in attributes) {
    field.setAttribute(key, attributes[key]);
  }

  if (attributes.id) {
    label.setAttribute("for", attributes.id);
  }

  label.appendChild(field);
  return label;
}

export function renderLayout() {
  const header = renderHeader();
  const quickAdd = renderQuickAdd();
  const taskForm = renderTaskForm();
  const taskDetails = renderTaskDetails();

  todoContainer.append(header, quickAdd, taskForm, taskDetails);
}
