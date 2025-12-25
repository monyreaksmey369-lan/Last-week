const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
    const container = document.querySelector(".container");

    // Create card
    const card = document.createElement("div");
    card.className = "card";

    // 1️ Random color for card
    card.style.backgroundColor = randomColor();

    // 2️ Set card text
    const content = document.createElement("p");
    content.textContent = "Hello";

    // 3️ Set card footer
    const footer = document.createElement("div");
    footer.className = "card-footer";

    // 4️ Manage footer button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove Card";

    removeBtn.addEventListener("click", () => {
        card.remove();
    });

    footer.appendChild(removeBtn);

    // 5️ Add card to container
    card.appendChild(content);
    card.appendChild(footer);
    container.appendChild(card);
}

//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector("#create");
btnCreate.addEventListener("click", createCard);
