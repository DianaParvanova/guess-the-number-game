let secretNumber = Math.floor(Math.random() * 100) + 1;
let tries = 0;
let maxTries = 10; // 🔹 максимум опити

const input = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const triesText = document.getElementById("tries");
const resetBtn = document.getElementById("resetBtn");

checkBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);

function checkGuess() {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "❗ Въведи число между 1 и 100!";
    return;
  }

  tries++;
  const remaining = maxTries - tries;
  triesText.textContent = `Опит ${tries} от ${maxTries}`;

  if (guess === secretNumber) {
    message.textContent = `🎉 Поздравления! Позна числото ${secretNumber}!`;
    message.style.color = "#90ee90";
    endGame();
  } else if (guess < secretNumber) {
    message.textContent = `⬆️ Твърде малко! (${remaining} оставащи опита)`;
    message.style.color = "yellow";
  } else {
    message.textContent = `⬇️ Твърде голямо! (${remaining} оставащи опита)`;
    message.style.color = "orange";
  }

  if (tries >= maxTries && guess !== secretNumber) {
    message.textContent = `❌ Загуби! Числото беше ${secretNumber}.`;
    message.style.color = "red";
    endGame();
  }

  input.value = "";
  input.focus();
}

function endGame() {
  checkBtn.disabled = true;
  input.disabled = true;
  resetBtn.classList.remove("hidden");
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  triesText.textContent = `Опити: 0 от ${maxTries}`;
  message.textContent = "";
  message.style.color = "white";
  checkBtn.disabled = false;
  input.disabled = false;
  resetBtn.classList.add("hidden");
  input.value = "";
}
