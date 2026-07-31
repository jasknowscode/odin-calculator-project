const num = [];
const firstNumber = parseInt(getElementById("number")); // store integers in a variable
const secondNumber = parseInt(getElementById("number")); // store second integers in a variable

// Global Operations
const operators = {
    "+": (a, b) => a + b, 
    "-": (a, b) => a - b, 
    "*": (a, b) => a * b, 
    "/": (a, b) => a / b,
}; // store operators as objects that call the functions of each operation accepting 2 parameters

function operate(operator, num1, num2) {
        if (operators[operator]) {
            return operators[operator](num1, num2);
        }
        return null;
}
// console.log(operate());

function evaluateExpression() {
    const parts = expression.match(/(\d+\.?\d*|[+\-*/])/g);
    let result = parseFloat(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
        const operator = parts[i];
        const nextNumber = parseFloat(parts[i + 1]);

        if (operators[operator]) {
            result = operators[operator](result, nextNumber);
        }
    return result;
    }
}

// Calculator functions
const add = function(num1, num2) {
    return num1 + num2;
}
// console.log(add(1, 2));

const subtract = function(num1, num2) {
    return num1 - num2;
}
// console.log(subtract(1, 2));

const multiply = function(num1, num2) {
    return num1 * num2;
}
// console.log(multiply(3, 3));

const divide = function(num1, num2) {
    return num1 / num2;
}
// console.log(divide(16, 4));





const btn = document.querySelectorAll('number').addEventListener((button) => (
    btn.onclick
));

//