// ===== Завдання 1 =====
document.getElementById("startTimer1").addEventListener("click", () => {
  let count = 0;
  const output = document.getElementById("timer1-output");
  output.textContent = "";
  const intervalId = setInterval(() => {
    count++;
    output.textContent = `Повідомлення №${count}`;
    if (count === 5) {
      clearInterval(intervalId);
      output.textContent += " — Інтервал зупинено.";
    }
  }, 1000);
});

// ===== Завдання 2 =====
document.getElementById("startAnimation").addEventListener("click", () => {
  let pos = 0;
  let size = 50;
  const maxPos = 400;

  const box1 = document.getElementById("animBox1");
  const box2 = document.getElementById("animBox2");
  const box3 = document.getElementById("animBox3");

  const interval = setInterval(() => {
    pos += 5;
    size += 1;

    box1.style.left = pos + "px";
    box1.style.width = size + "px";

    box2.style.left = pos + 20 + "px";
    box2.style.height = size + "px";

    box3.style.left = pos + 40 + "px";
    box3.style.borderRadius = size / 2 + "px";

    if (pos > maxPos) {
      clearInterval(interval);
      alert("Анімація завершена!");
    }
  }, 100);
});

// ===== Завдання 3 =====
document.getElementById("startGame").addEventListener("click", () => {
  const gameArea = document.getElementById("game-area");
  const scoreDisplay = document.getElementById("score");
  const timerDisplay = document.getElementById("game-timer");
  gameArea.innerHTML = "";
  let score = 0;
  scoreDisplay.textContent = `Очки: ${score}`;

  // Створимо 5 кнопок-целей
  for (let i = 0; i < 5; i++) {
    const btn = document.createElement("button");
    btn.textContent = `Ціль ${i + 1}`;
    btn.style.marginRight = "10px";
    btn.addEventListener("click", () => {
      score++;
      scoreDisplay.textContent = `Очки: ${score}`;
      btn.disabled = true;
      btn.style.opacity = 0.5;
    });
    gameArea.appendChild(btn);
  }

  // Лічильник часу 10 секунд
  let timeLeft = 10;
  timerDisplay.textContent = `Час: ${timeLeft} сек.`;

  const timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Час: ${timeLeft} сек.`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      alert(`Гра завершена! Ваш результат: ${score} очок.`);
      // Заблокуємо всі кнопки
      [...gameArea.children].forEach((btn) => (btn.disabled = true));
    }
  }, 1000);
});

// ===== Завдання 4 =====
document.getElementById("startTimeout").addEventListener("click", () => {
  const seconds = parseInt(document.getElementById("timeInput").value, 10);
  const msg = document.getElementById("timeout-message");
  msg.textContent = "";

  if (isNaN(seconds) || seconds <= 0) {
    alert("Введіть будь ласка коректне число секунд!");
    return;
  }

  msg.textContent = `Відлік починається: через ${seconds} секунд буде повідомлення.`;

  setTimeout(() => {
    msg.textContent = `Час вийшов! Минуло ${seconds} секунд.`;
  }, seconds * 1000);
});
