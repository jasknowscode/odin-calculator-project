const display = document.getElementById('display');
const operatorBtn = document.getElementsByClassName('operator-btn');


function add(num1, num2) {
    return num1 + num2;
};
function subtract(num1, num2) {
    return num1 - num2;
};
function multiply(num1, num2) {
    return num1 * num2;
};
function divide(num1, num2) {
    return num1 / num2;
};

const operators = {
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
  '=': calculate,
};

// Appends value to display where numbers and characters are shown
function appendToDisplay(input) {
    display.value += input;
};
// Clear display functionality
function clearDisplay() {
    display.value = '';
};
// Delete character functionality
function deleteFromDisplay() {
    display.value = display.value.slice(0, -1);
};

function percentage() {
    display.value = parseFloat(display.value) / 100;
};

function toggleSign() {
    display.value = -parseFloat(display.value);
};
// write a function that executes everything after you press '='
// create two passes, reading left to right 
// starting with * and / before doing a second pass for + and -
// iterate through string checking regEx for operators and numbers

function calculate() {
    let operation = display.value.match(/(?<!\d)-?\d+\.?\d*|[+\-*/]/g);
    let result;

    let i = 1;
    while (i < operation.length) {
        if (operation[i] === '*' || operation[i] === '/') {
            let num1 = (result === undefined) ? parseFloat(operation[i - 1]) : result;
            let num2 = parseFloat(operation[i + 1]);
            let operatorPosition = operators[operation[i]];
            result = operatorPosition(num1, num2);
            console.log("i:", i, "num1:", num1, "num2:", num2, "result:", result);
            operation.splice(i-1, 3, result);         
        } else {
            i += 2;
        }
    }

    for (let j = 1; j < operation.length; j += 2) {
        let num1 = (j === 1) ? parseFloat(operation[j - 1]) : result;
        let num2 = parseFloat(operation[j + 1]);
        let operatorPosition = operators[operation[j]];
        result = operatorPosition(num1, num2);      
    }
    display.value = result;
    return result;
};
