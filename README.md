# ELEC 3 Node.js Activities

**Student:** Jonathan L. Ordonio  
**Section:** IV-BSIT-B  
**Course Code:** ELEC 3  
**Course Title:** Elective 3

## Set 1 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 - Project Setup and Package Management | Sets up a Node.js project and runs a basic package-based program. | [View Activity](./set1/n1-setup/) |
| N2 - Modular Calculator | Uses local modules and the OS module to perform arithmetic operations. | [View Activity](./set1/n2-calculator/) |
| N3 - File Manager with fs and path | Creates, reads, updates, deletes, and lists text files using Node.js core modules. | [View Activity](./set1/n3-file-manager/) |

## N1 - Project Setup and Package Management

This activity demonstrates Node.js and npm setup, project initialization, package.json, dependencies, and the first runnable program.

**How to run**

```bash
cd set1/n1-setup
npm install
npm start
```

**Sample Screenshot**

![N1 Program Output](./set1/n1-setup/Screenshot%202026-11-28%20113535.png)

## N2 - Modular Calculator

This activity uses reusable modules for arithmetic operations and formatted output. The supported operations are `add`, `subtract`, `multiply`, `divide`, and `average`.

**How to run**

```bash
cd set1/n2-calculator
node index.js add 5 10 15
node index.js subtract 20 5
node index.js multiply 4 3
node index.js divide 20 4
node index.js average 8 12 16
```

**Sample Screenshot**

![N2 Program Output](./set1/n2-calculator/Screenshot%202026-11-28%20142118.png)

## N3 - File Manager with fs and path

This activity demonstrates file-system operations on text files inside the `files` folder.

**How to run**

```bash
cd set1/n3-file-manager
node index.js create example.txt "Hello from Node.js"
node index.js read example.txt
node index.js update example.txt " Additional text"
node index.js list
node index.js delete example.txt
```

Run `node index.js` without a command to display the available commands.

**Sample Screenshots**

![N3 File Listing](./set1/n3-file-manager/Screenshot%202026-11-28%20154420.png)

![N3 Program Output](./set1/n3-file-manager/Screenshot%202026-11-28%20155050.png)
