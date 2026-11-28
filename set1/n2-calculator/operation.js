//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N2 - Modular Calculator
//  Nov. 28, 2026

// adds all provided numbers
function add(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// subtracts all provided numbers from the first number
function subtract(...numbers) {
    return numbers.slice(1).reduce(
        (total, num) => total - num
        , numbers[0]
    );
}

// multiplies all provided numbers
function multiply(...numbers) {
    return numbers.reduce((total, num) => total * num, 1);
}

// divides two numbers and checks for division by zero
function divide (a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

//calculates the average of all provided numbers
function average(...numbers) {
    return add(...numbers) / numbers.length;
}

// Export the functions for use in other files
module.exports = {
    add,
    subtract,  
    multiply,
    divide,
    average
}; 