const display = document.getElementById('display');
const operatorBtn = document.getElementsByClassName('operator-btn');

const operators = {
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
  '=': calculate,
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

// Calculator functions
// Appends value to display where numbers and characters are shown
function appendToDisplay(input){
    display.value += input;
};
// Clear display functionality
function clearDisplay(){
    display.value='';
};
// Delete character functionality
function deleteFromDisplay() {
    display.value = display.value.slice(0, -1);
};

function positiveNegativeBtn() {
};

    // iterate over each key to assess any two numbers
    // and evaluate two numbers and an operator for an operation
    // num1, num2, operator => function
    // from left to right in order of operation

function calculate() {
    let operation = display.value.match(/(\d+\.?\d*|[+\-*/])/g); 
    let result = 0;

    for (let i = 1; i < operation.length; i += 2) {
        let operatorBtn = operation[i];
        let num1 = parseFloat(operation[i - 1]);
        let num2 = parseFloat(operation[i + 1]);

        if (operatorBtn ===  '+') {
            return result = add(result, num2);
        } else if (operatorBtn === '-') {
            return result = subtract(num1, num2);
        } else if (operatorBtn === '*') {
            return result = multiply(num1, num2);
        } else if (operatorBtn === '/') {
            return result = divide(num1, num2);
        } else {
            return result;
        }
    }
    return display.value = result;
}