//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N2 - Modular Calculator
//  Nov. 28, 2026

// formats the result of a calculation into a readable string
function formatResult(operation, numbers, result) {
    const sysmbols = { // mapping of operation names to symbols
        add: '+',
        subtract: '-',
        multiply: '*',
        divide: '/',
    };

    let expression;

    // Format the expression based on the operation
    if(operation === 'average') {
        expression = `average(${numbers.join(", ")})`;
    } else {
        expression = numbers.join(` ${sysmbols[operation]} `);
    }

    return `${expression} = ${result}`;
}

// Export the function for use in other files
module.exports = {
    formatResult
};