const display = document.getElementById('display');
const operatorBtn = document.getElementsByClassName('operator-btn');


// Appends value to display where numbers and characters are shown
function appendToDisplay(input) {
    display.value += input;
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



function operation(buttonValue, number) {
    let userInput = document.getElementById('display');
    let number = parseFloat(userInput);
    let button = document.querySelectorAll('operator-btn');
    button += buttonValue;
    for (i = 1; i < button.length; i += 2) {
        if (button === '+/-') {
            if (button === +number) {
                return +number;
            }   else {
                return -number;
            }
        }   else if (button === '%') {
            return number = parseFloat(1/100);
        }   else if (button === '.') {
            return userInput.number = number.slice('.');
        }
    }
}
// Calculator functions

// Clear display functionality
function clearDisplay() {
    display.value='';
};
// Delete character functionality
function deleteFromDisplay() {
    display.value = display.value.slice(0, -1);
};

function positiveNegativeBtn() {
};

// iterate over each key to assess two numbers and an operator
// And reassign index [i] to 2 indices to the right [i] = [i + 2]
// compare operator in operation expression stored in variable 
// Evaluate num1, num2, operator => result function
// And return 
// from left to right in order of operations

function calculate() {
    let operation = display.value.match(/(\d+\.?\d*|[+\-*/])/g); 
    let result = 0;

    for (let i = 1; i < operation.length; i += 2) {
        let operatorBtn = operation[i];
        let num1 = parseFloat(operation[i - 1]);
        let num2 = parseFloat(operation[i + 1]);

        if (operatorBtn ===  '+') {
            return result = add(num1, num2);
        } else if (operatorBtn === '-') {
            return result = subtract(num1, num2);
        } else if (operatorBtn === '*') {
            return result = multiply(num1, num2);
        } else if (operatorBtn === '/') {
           if (num2 === 0) {
            return result = "Err";
           } else {
            return result = divide(num1, num2);
           }
        } else {
            return "Invalid";
        }
    }


}
console.log(result);