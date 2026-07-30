// Global Operations
const operators = {
    "+": add, 
    "-": subtract, 
    "*": multiply, 
    "/": divide, 
    }; // store operators as objects
const firstNumber = parseInt(getElementById("number")); // store integers in a variable
const secondNumber = parseInt(getElementById("number")); // store second integers in a variable

// Calculator functions
const add = function(add1, add2) {
    return(add1 + add2);
}
// console.log(add(1, 2));

const subtract = function(sub1, sub2) {
    return(sub1 - sub2);
}
// console.log(subtract(1, 2));

const multiply = function(multi1, multi2) {
    return(multi1 * multi2);
}
// console.log(multiply(3, 3));

const divide = function(div1, div2) {
    return(div1 / div2);
}
// console.log(divide(16, 4));

function operate(operator, x, y) {
        if (operator === operators[0].add) {
            return add(x, y);
        } else if (operator === operators[1].subtract) {
            return subtract(x, y);
        } else if (operator === operators[2].multiply) {
            return multiply(x, y);
        } else if (operator === operators[3].divide) {
            return divide(x, y) 
        } else {
            return undefined;
        }
}
// console.log(operate());