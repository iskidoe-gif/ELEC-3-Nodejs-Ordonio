//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N2 - Modular Calculator
//  Nov. 28, 2026

const operations = require('./operation');
const formatResult = require('./formatter');
const os = require('os');

// Read command-line arguments
const args = process.argv.slice(2);

const operation = args[0];
const numbers = args.slice(1).map(Number);

// Display usage instructions
function showUsage() {
    console.log("Usage: node index.js <operation> <number1> <number2> ...");
    console.log("Operations: add, subtract, multiply, divide, average");
    console.log("Example: node index.js add 5 10 15");
}

// Check if operation was provided
if (!operation) {
    console.error("Error: No operation provided.");
    showUsage();
    process.exit(1);
}

//Check if operation exists
if (!operations[operation]) {
    console.error(`Error: Unknown operation '${operation}'.`);
    showUsage();
    process.exit(1);
}

// check number of inputs
if (numbers.length === 0 || numbers.some(num => !Number.isFinite(num))) {
    console.error("Error: Please provide valid numbers.");
    process.exit(1);
}

// Division requires exactly two numbers
if (operation === 'divide' && numbers.length !== 2) {
    console.error("Error: Division requires exactly two numbers.");
    process.exit(1);
}

try {
    // Perform the operation
    const result = operations[operation](...numbers);

    //Format and display the result
    console.log(formatResult(operation, numbers, result));

    // Built-in OS module
    console.log(`Operating System: ${os.platform()}`);

} catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
}