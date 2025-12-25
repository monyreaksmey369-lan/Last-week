function addItem() {
  // 2- Set the description from the text field
  const descriptionInput = document.getElementById("description");
  const prioritySelect = document.getElementById("priority");

  const description = descriptionInput.value.trim();
  const priority = prioritySelect.value;

  if (description === "") {
    alert("Please enter a task");
    return;
  }

  // 1- Create a new task
  const task = {
    description: description,
    priority: priority
  };

  // 4- Add the new object to the array
  tasks.push(task);
  console.log(tasks);

  // DOM
  const container = document.querySelector(".container");
  const item = document.createElement("div");
  item.classList.add("item");
  item.textContent = task.description;

  if (task.priority === "High") {
    item.style.backgroundColor = "red";
  } else {
    item.style.backgroundColor = "gray";
  }

  container.appendChild(item);
  descriptionInput.value = "";
}
// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
