import logoPath from "../asset/logo.png";
import editPath from "../asset/edit.png";
import deletePath from "../asset/bin.png";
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

  addTaskBtn.addEventListener("click", () => {
    if (inputElem.value === "") {
      errorMsg.textContent = "please add a task!";
      return;
    }
    errorMsg.textContent = "";

    let li = document.createElement("li");
    const taskText = document.createElement("span");
    taskText.textContent = inputElem.value;

    const checkIcon = document.createElement("span");
    checkIcon.classList.add("check-icon");

    inputElem.value = "";

    checkIcon.addEventListener("click", () => {
      li.classList.toggle("checked");
    });

    const editContainer = document.createElement("div");
    editContainer.classList.add("task-additions");

    const detailsBtn = document.createElement("button");
    detailsBtn.classList.add("details-btn");
    detailsBtn.textContent = "Details";

    const updateImg = document.createElement("img");
    updateImg.src = editPath;
    updateImg.alt = "Edit icon";
    updateImg.width = 24;
    updateImg.height = 26;

    const deleteImg = document.createElement("img");
    deleteImg.src = deletePath;
    deleteImg.alt = "trash icon";
    deleteImg.width = 24;
    deleteImg.height = 26;

    editContainer.append(detailsBtn, updateImg, deleteImg);

    li.append(checkIcon, taskText, editContainer);
    listContainer.appendChild(li);
  });
  return div;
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
    // typing state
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

    // when save is clicked
    saveBtn.addEventListener("click", () => {
      const text = itemInput.value.trim();

      if (!text) {
        errorMsg.textContent = "Please enter a checklist item.";
        return;
      }

      errorMsg.textContent = "";

      if (text) {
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
          if (checkbox.checked) {
            label.classList.add("completed");
          } else {
            label.classList.remove("completed");
          }
        });
      } else {
        errorMsg.textContent = "Please enter a checklist item before saving.";
      }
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

  todoContainer.append(header, quickAdd, taskForm);
}
