// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;
const MAX_TRIES = 3;
const RESET_TIME = 5;
let triesLeft = MAX_TRIES;
let countdown;
let timeLeft = RESET_TIME;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);


const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  triesLeft = MAX_TRIES;
  passwordInput.value = "";

  hide(lostView);
  hide(wonView);
  show(passwordView);


}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
  
}
function showLost() {
    // You can use this function to dispaly the Lost View
  hide(passwordView);
  hide(wonView);
  show(lostView);
  
}

function handleCheck() {
     // Manage your logic when the button is pressed
    const userCode = Number(passwordInput.value);

    if (!passwordInput.value) return;

    if (userCode === SECRET_CODE) {
      showWin();
      return;
    }
    triesLeft--;

    if (userCode < SECRET_CODE){
      countdown = setInterval(() => {
      timeLeft--;
      instructionLabel.textContent = `Wrong code! You have ${triesLeft} attempt(s) left.`;
      tryAgainButton.textContent = `Try again !(${triesLeft}chances left)`;

      if (timeLeft === 0) {
      clearInterval(countdown);
      showGame();
        }
      }, 1000);
      showLost();
    }
    if (userCode === 0) {
      showLost();

    }
}
function handleEnterPasserord(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}
// MAIN   ---------------------------------------------------------
showGame();
 