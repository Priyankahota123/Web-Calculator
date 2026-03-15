const display = document.getElementById('display');

function appendToDisplay(input) {
    const currentVal = display.value;

    // Prevent starting with an operator (except minus)
    if (currentVal === "" && ['*', '/', '+'].includes(input)) return;

    // DECIMAL LOGIC: Prevent multiple decimals in a single number
    if (input === '.') {
        // Split by operators to check only the current number being typed
        const parts = currentVal.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) return; 
    }

    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        // If display is empty, do nothing
        if (display.value === "") return;

        // Perform calculation
        let result = eval(display.value);

        // Check for division by zero (Infinity)
        if (result === Infinity || result === -Infinity) {
            display.value = "Error: Div by 0";
            setTimeout(clearDisplay, 2000);
            return;
        }

        // Handle long decimals (Round to 8 places to avoid JS floating point bugs)
        // e.g., 0.1 + 0.2 becomes 0.3 instead of 0.30000000004
        display.value = Math.round(result * 100000000) / 100000000;

    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}