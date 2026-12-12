const display = document.getElementById("display");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  if (!display) return;
  display.textContent = currentInput;
}

function clearAll() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldResetDisplay) {
    clearAll();
    return;
  }
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateDisplay();
}

function appendNumber(num) {
  if (shouldResetDisplay) {
    currentInput = num === "." ? "0." : String(num);
    shouldResetDisplay = false;
  } else if (currentInput === "0" && num !== ".") {
    currentInput = String(num);
  } else {
    if (num === "." && currentInput.includes(".")) return;
    currentInput += String(num);
  }
  updateDisplay();
}

function calculate(a, b, op) {
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;

  switch (op) {
    case "+":
      return Number((a + b).toFixed(10));
    case "-":
    case "−":
      return Number((a - b).toFixed(10));
    case "*":
    case "×":
      return Number((a * b).toFixed(10));
    case "/":
    case "÷":
      return b === 0 ? "Error" : Number((a / b).toFixed(10));
    case "%":
      return Number(((a * b) / 100).toFixed(10));
    default:
      return b;
  }
}

function setOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && !shouldResetDisplay && previousInput !== null) {
    const result = calculate(parseFloat(previousInput), inputValue, operator);
    currentInput = String(result);
    previousInput = result === "Error" ? null : String(result);
  } else {
    previousInput = String(inputValue);
  }

  operator = nextOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function handleEquals() {
  if (operator === null || previousInput === null) return;

  const firstValue = parseFloat(previousInput);
  const secondValue = shouldResetDisplay ? firstValue : parseFloat(currentInput);
  const result = calculate(firstValue, secondValue, operator);

  currentInput = String(result);
  previousInput = null;
  operator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

document.querySelectorAll(".btn-number").forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.number || btn.textContent.trim();
    appendNumber(value);
  });
});

document.querySelectorAll(".btn-operator").forEach((btn) => {
  btn.addEventListener("click", () => {
    const op = btn.dataset.operator || btn.textContent.trim();
    setOperator(op);
  });
});

document.querySelectorAll("[data-action='clear']").forEach((btn) => {
  btn.addEventListener("click", clearAll);
});

document.querySelectorAll("[data-action='backspace']").forEach((btn) => {
  btn.addEventListener("click", deleteLast);
});

document.querySelectorAll("[data-action='equals']").forEach((btn) => {
  btn.addEventListener("click", handleEquals);
});

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    appendNumber(e.key);
  } else if (e.key === ".") {
    appendNumber(".");
  } else if (["+", "-", "*", "/", "%"].includes(e.key)) {
    setOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    handleEquals();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearAll();
  }
});

updateDisplay();
