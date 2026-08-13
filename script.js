const display = document.getElementById('display');
const operatorBtn = document.getElementsByClassName('operator-btn');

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
// write a function that executes everything you press '='
// create two passes, reading left to right 

function calculate() {
    let operation = display.value.match(/(\d+\.?\d*|[+\-*/])/g);
    let result;

    let i = 1;
    while (i < operation.length) {
        let num1 = (i === 1) ? parseFloat(operation[i - 1]) : result;
        let num2 = parseFloat(operation[i + 1]);
        let operatorPosition = operators[operation[i]];
        result = operatorPosition(num1, num2);
        
        if (operation[i] === '*' || operation[i] === '/') {
            operation.splice(i-1, 3, result);         
        } else {
            i += 2;
        }
    }


    for (let i = 1; i < operation.length; i += 2) {
        let num1 = (i === 1) ? parseFloat(operation[i - 1]) : result;
        let num2 = parseFloat(operation[i + 1]);
        let operatorPosition = operators[operation[i]];
        result = operatorPosition(num1, num2);      
    }
    display.value = result;


    return result;
};
