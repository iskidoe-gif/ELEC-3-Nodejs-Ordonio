//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N3 - File Manager with fs and path
//  Nov. 28, 2026


const fs = require("fs");
const path = require("path");

// Create files folder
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

    if (path.extname(name).toLowerCase() !== ".txt") {
        throw new Error("Only .txt files are allowed.");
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

// UPDATE a file
function updateFile(name, content) {
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        throw new Error(`File '${name}' does not exist.`);
    }

    if (!content) {
        throw new Error("Please provide text to append.");
    }

    fs.appendFileSync(filePath, content);

    console.log(`File updated successfully: ${name}`);
}

// DELETE a file
function deleteFile(name) {
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        throw new Error(`File '${name}' does not exist.`);
    }

    fs.unlinkSync(filePath);

    console.log(`File deleted successfully: ${name}`);
}

// LIST all files
function listFiles() {
    const entries = fs.readdirSync(FILES_DIR, {
        withFileTypes: true
    });

    const files = entries.filter(entry =>
        entry.isFile() &&
        path.extname(entry.name).toLowerCase() === ".txt"
    );

    if (files.length === 0) {
        console.log("No text files found.");
        return;
    }

    console.log("\n===== FILE MANAGER =====");

    files.forEach(file => {
        const filePath = path.join(FILES_DIR, file.name);
        const fileName = path.basename(filePath);
        const extension = path.extname(filePath);
        const content = fs.readFileSync(filePath, "utf8");

        console.log("\n------------------------");
        console.log(`Full Path: ${filePath}`);
        console.log(`File Name: ${fileName}`);
        console.log(`Extension: ${extension}`);
        console.log(`Contents: ${content}`);
    });

    console.log("\n===== END OF FILE LIST =====");
}

// Execute commands
try {
    switch (command) {
        case "create":
            createFile(filename, args.slice(2).join(" "));
            break;

        case "read":
            readFile(filename);
            break;

        case "update":
            updateFile(filename, args.slice(2).join(" "));
            break;

        case "delete":
            deleteFile(filename);
            break;

        case "list":
            listFiles();
            break;

        default:
            console.log("Unknown command.");
            console.log("Available commands:");
            console.log('create <filename> "content"');
            console.log("read <filename>");
            console.log('update <filename> "additional text"');
            console.log("delete <filename>");
            console.log("list");
    }
} catch (error) {
    console.log(`Error: ${error.message}`);
}