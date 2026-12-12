const display = document.querySelector(".display, #display, input, .screen");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  if (display) {
    if ("value" in display) {
      display.value = currentInput;
    } else {
      display.textContent = currentInput;
    }
  }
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
  if (currentInput === "0" || shouldResetDisplay) {
    currentInput = num === "." ? "0." : String(num);
    shouldResetDisplay = false;
  } else {
    if (num === "." && currentInput.includes(".")) return;
    currentInput += String(num);
  }
  updateDisplay();
}

function setOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && !shouldResetDisplay && previousInput !== null) {
    const result = calculate(parseFloat(previousInput), inputValue, operator);
    currentInput = String(result);
    previousInput = String(result);
  } else {
    previousInput = String(inputValue);
  }

  operator = nextOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate(a, b, op) {
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;

  switch (op) {
    case "+":
    case "add":
      return Number((a + b).toFixed(10));
    case "-":
    case "subtract":
      return Number((a - b).toFixed(10));
    case "*":
    case "×":
    case "x":
    case "X":
    case "multiply":
      return Number((a * b).toFixed(10));
    case "/":
    case "÷":
    case "divide":
      return b === 0 ? "Error" : Number((a / b).toFixed(10));
    case "%":
    case "percent":
      return Number(((a * b) / 100).toFixed(10));
    default:
      return b;
  }
}

function handleEquals() {
  if (operator === null || previousInput === null) return;
  const secondValue = shouldResetDisplay ? parseFloat(previousInput) : parseFloat(currentInput);
  const result = calculate(parseFloat(previousInput), secondValue, operator);
  currentInput = String(result);
  previousInput = null;
  operator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const text = btn.textContent.trim();
    const action = btn.dataset.action || btn.dataset.value;

    if (action === "clear" || text === "C") {
      clearAll();
    } else if (action === "delete" || action === "backspace" || text.includes("⌫") || text.includes("×") && btn.classList.contains("delete")) {
      deleteLast();
    } else if (action === "equals" || text === "=") {
      handleEquals();
    } else if (["+", "-", "*", "×", "x", "X", "/", "÷", "%"].includes(text) || ["add", "subtract", "multiply", "divide", "percent"].includes(action)) {
      setOperator(action || text);
    } else if (/^[0-9.]$/.test(text)) {
      appendNumber(text);
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") appendNumber(e.key);
  else if (e.key === ".") appendNumber(".");
  else if (["+", "-", "*", "/"].includes(e.key)) setOperator(e.key);
  else if (e.key === "%") setOperator("%");
  else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    handleEquals();
  } else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
});

updateDisplay();
