let currentInput = "";
let operator = "";
let previousInput = "";

function appendNumber(num) {
    currentInput += num;
    updateDisplay(currentInput);
}

function setOperation(op) {
    operator = op;
    previousInput = currentInput;
    currentInput = "";
}

function updateDisplay(value) {
    document.getElementById("display").value = value;
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    operator = "";
    updateDisplay("");
}

function calculate() {
    let result = 0;

    let num1 = parseFloat(previousInput);
    let num2 = parseFloat(currentInput);

    if (operator === "+") result = num1 + num2;
    if (operator === "-") result = num1 - num2;
    if (operator === "*") result = num1 * num2;
    if (operator === "/") result = num1 / num2;

    updateDisplay(result);
    currentInput = result.toString();
}

function square() {
    if (currentInput) {
        let result = Math.pow(parseFloat(currentInput), 2);
        updateDisplay(result);
        currentInput = result.toString();
    }
}

function cube() {
    if (currentInput) {
        let result = Math.pow(parseFloat(currentInput), 3);
        updateDisplay(result);
        currentInput = result.toString();
    }
}
