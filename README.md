# ELEC 3 Node.js Activities

**Student:** Jonathan L. Ordonio  
**Section:** IV-BSIT-B  
**Course Code:** ELEC 3  
**Course Title:** Elective 3

## Requirements

- Node.js
- npm
- Windows PowerShell

Run the commands from the repository root:

```text
C:\ELEC 3\ELEC3-Nodejs-Ordonio
```

The Set 2 servers use port `8000`. Start only one server at a time and stop it with `Ctrl+C` before starting another server.

## Set 1 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 - Project Setup and Package Management | Node.js and npm setup, dependencies, and the first runnable program. | [N1 folder](./set1/n1-setup/) |
| N2 - Modular Calculator | Local modules and the OS module used for arithmetic operations. | [N2 folder](./set1/n2-calculator/) |
| N3 - File Manager with fs and path | Create, read, update, delete, and list text files. | [N3 folder](./set1/n3-file-manager/) |

### N1 - Project Setup and Package Management

**How to run**

```powershell
cd "set1/n1-setup"
npm install
npm start
```

The equivalent direct command is:

```powershell
node index.js
```

**Screenshot**

![N1 setup and program output](./set1/n1-setup/Screenshot%202026-11-28%20113535.png)

### N2 - Modular Calculator

**How to run**

```powershell
cd "set1/n2-calculator"
node index.js add 5 10 15
node index.js subtract 20 5
node index.js multiply 4 3
node index.js divide 20 4
node index.js average 8 12 16
```

Run `node index.js` without arguments to display usage instructions.

**Screenshot**

![N2 calculator output](./set1/n2-calculator/Screenshot%202026-11-28%20142118.png)

### N3 - File Manager with fs and path

**How to run**

```powershell
cd "set1/n3-file-manager"
node index.js create example.txt "Hello from Node.js"
node index.js read example.txt
node index.js update example.txt " Additional text"
node index.js list
node index.js delete example.txt
```

Run `node index.js` without a command to display all available commands.

**Screenshot**

![N3 file manager output](./set1/n3-file-manager/Screenshot%202026-11-28%20155050.png)

## Set 2 Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N4 - Basic HTTP Server | Serves home, about, and contact pages with the built-in HTTP module. | [N4 folder](./set2/n4-server/) |
| N5 - REST-style API | Implements student CRUD endpoints with the built-in HTTP module. | [N5 folder](./set2/n5-api/) |
| N6 - Middleware and API Testing | Adds custom logger and JSON middleware, then tests all student API endpoints. | [N6 folder](./set2/n6-middleware/) |

### N4 - Basic HTTP Server

**How to run**

```powershell
cd "set2/n4-server"
node server.js
```

Open these addresses in a browser:

- `http://localhost:8000/`
- `http://localhost:8000/about`
- `http://localhost:8000/contact`

**Screenshot**

![N4 home page](./set2/n4-server/HOME%20PAGE.png)

### N5 - REST-style API

**How to run**

```powershell
cd "set2/n5-api"
node server.js
```

The server is available at `http://localhost:8000`.

Test the API from another PowerShell window:

```powershell
curl.exe http://localhost:8000/api/students
curl.exe http://localhost:8000/api/students/1
curl.exe -X POST -H "Content-Type: application/json" -d "{\"name\":\"Maria Santos\",\"age\":20,\"course\":\"BSIT\"}" http://localhost:8000/api/students
curl.exe -X PUT -H "Content-Type: application/json" -d "{\"name\":\"Maria Santos\",\"age\":21,\"course\":\"BSCS\"}" http://localhost:8000/api/students/1
curl.exe -X DELETE http://localhost:8000/api/students/1
```

Use PowerShell's built-in REST command instead of `curl.exe` if preferred:

```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/students" -Method Get
Invoke-RestMethod -Uri "http://localhost:8000/api/students/1" -Method Get
Invoke-RestMethod -Uri "http://localhost:8000/api/students" -Method Post -ContentType "application/json" -Body '{"name":"Maria Santos","age":20,"course":"BSIT"}'
Invoke-RestMethod -Uri "http://localhost:8000/api/students/1" -Method Put -ContentType "application/json" -Body '{"name":"Maria Santos","age":21,"course":"BSCS"}'
Invoke-RestMethod -Uri "http://localhost:8000/api/students/1" -Method Delete
```

**API endpoints**

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Screenshot**

![N5 student API response](./set2/n6-middleware/GET%20-%20_students.png)

### N6 - Middleware and API Testing

**How to run**

```powershell
cd "set2/n6-middleware"
node server.js
```

The server is available at `http://localhost:8000`.

Test the endpoints from another PowerShell window:

```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/students" -Method Get
Invoke-RestMethod -Uri "http://localhost:8000/api/students/1" -Method Get
Invoke-RestMethod -Uri "http://localhost:8000/api/students" -Method Post -ContentType "application/json" -Body '{"name":"Maria Santos","age":20,"course":"BSIT"}'
Invoke-RestMethod -Uri "http://localhost:8000/api/students/4" -Method Put -ContentType "application/json" -Body '{"name":"Maria Santos","age":21,"course":"BSCS"}'
Invoke-RestMethod -Uri "http://localhost:8000/api/students/4" -Method Delete
```

The server logs each request method and URL through the logger middleware.

**Screenshot**

![N6 middleware GET student API test](./set2/n6-middleware/GET%20-%20_students.png)
