
const fs = require("fs");
const path = require("path");

// Create the files folder
const FILES_DIR = path.join(__dirname, "files");

if (!fs.existsSync(FILES_DIR)) {
    fs.mkdirSync(FILES_DIR);
}

// Get command-line arguments
const args = process.argv.slice(2);
const command = args[0];
const filename = args[1];

// Build file path
function getFilePath(name) {
    if (!name || path.basename(name) !== name ||
        name === "." || name === "..") {
        throw new Error("Invalid filename.");
    }

    return path.join(FILES_DIR, name);
}

// CREATE a file
function createFile(name, content) {
    const filePath = getFilePath(name);

    if (!content) {
        throw new Error("Please provide file content.");
    }

    fs.writeFileSync(filePath, content, { flag: "wx" });

    console.log(`File created successfully: ${name}`);
}

// READ a file
function readFile(name) {
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        throw new Error(`File '${name}' does not exist.`);
    }

    const content = fs.readFileSync(filePath, "utf8");

    console.log(`\nFile Name: ${name}`);
    console.log(`Content: ${content}`);
}

// Execute commands
try {
    switch (command) {
        case "create":
            createFile(name = filename, args.slice(2).join(" "));
            break;

        case "read":
            readFile(filename);
            break;

        default:
            console.log("Unknown command.");
            console.log("Available commands:");
            console.log('create <filename> "content"');
            console.log("read <filename>");
    }
} catch (error) {
    console.log(`Error: ${error.message}`);
}
