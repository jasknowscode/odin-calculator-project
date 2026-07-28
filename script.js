// Global Operations
const num1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // store integers in a variable
const operator = ["+", "-", "*", "/", "="]; // store operators as strings?
const num2 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // store second integers in a variable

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

function operate(operator, number1, number2) {
    console.log(operator[0].add(number1, number2));
}
// console.log(operate());