//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N6 - Middleware and API Testing
//  Dec. 4,2026

const http = require('http');

// Sample student data
let students = [
    { id: 1, name: 'Juan Tow Trei', age: 21, course: 'BSIT' },
    { id: 2, name: 'Lancelot', age: 20, course: 'BSCS' },
    { id: 3, name: 'Pedro Yin', age: 22, course: 'BSIT' }
];

// JSON response helper
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

// Read JSON request body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// Middleware storage
const middlewares = [];

// Register middleware
function use(middleware) {
    middlewares.push(middleware);
}

// Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.url}`
    );

    next();
}


// JSON Middleware
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    next();
}

// Register middleware
use(loggerMiddleware);
use(jsonMiddleware);

// Execute middleware in order
function runMiddlewares(req, res, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];
            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    next();
}

// Create server
const server = http.createServer((req, res) => {

    runMiddlewares(req, res, async () => {

        const url = new URL(req.url, 'http://localhost:8000');
        const pathname = url.pathname;

         // GET all students
        if (req.method === 'GET' && pathname === '/api/students') {
            return sendJSON(res, 200, students);
        }

        // GET student by ID
        else if (req.method === 'GET' && /^\/api\/students\/\d+$/.test(pathname)) {
            const id = Number(pathname.split('/')[3]);
            const student = students.find(s => s.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: 'Student not found'
                });
            }

            return sendJSON(res, 200, student);
        }
    
        // POST - Add a new student
        else if (req.method === 'POST' && pathname === '/api/students') {
            try {
                const data = await readBody(req);

                if (
                    typeof data.name !== 'string' ||
                    !data.name.trim() ||
                    typeof data.course !== 'string' ||
                    !data.course.trim() ||
                    data.age === undefined ||
                    data.age === null ||
                    data.age === ''
                ) {
                    return sendJSON(res, 400, {
                        message: 'Name, age, and course are required'
                    });
                }

                const age = Number(data.age);

                if (!Number.isInteger(age) || age <= 0) {
                    return sendJSON(res, 400, {
                        message: 'Age must be a positive integer'
                    });
                }

                const newStudent = {
                    id: students.length > 0
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: data.name.trim(),
                    age: age,
                    course: data.course.trim()
                };

                students.push(newStudent);

                return sendJSON(res, 201, newStudent);

            } catch (error) {
                return sendJSON(res, 400, {
                    message: 'Invalid JSON body'
                });
         }
    }

        // PUT - Update a student
        else if (req.method === 'PUT' && /^\/api\/students\/\d+$/.test(pathname)) {
            try {
                const id = Number(pathname.split('/')[3]);
                const student = students.find(s => s.id === id);

                if (!student) {
                    return sendJSON(res, 404, {
                        message: 'Student not found'
                    });
                }

                const data = await readBody(req);

                if (
                    typeof data.name !== 'string' ||
                    !data.name.trim() ||
                    typeof data.course !== 'string' ||
                    !data.course.trim() ||
                    data.age === undefined ||
                    data.age === null ||
                    data.age === ''
                ) {
                    return sendJSON(res, 400, {
                        message: 'Name, age, and course are required'
                    });
                }

                const age = Number(data.age);

                if (!Number.isInteger(age) || age <= 0) {
                    return sendJSON(res, 400, {
                        message: 'Age must be a positive integer'
                    });
                }

                student.name = data.name.trim();
                student.age = age;
                student.course = data.course.trim();

                return sendJSON(res, 200, student);

            } catch (error) {
                return sendJSON(res, 400, {
                    message: 'Invalid JSON body'
                });
            }
        }

        // DELETE - Remove a student
        else if (req.method === 'DELETE' && /^\/api\/students\/\d+$/.test(pathname)) {
            const id = Number(pathname.split('/')[3]);
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: 'Student not found'
                });
            }

            const deletedStudent = students.splice(index, 1)[0];

            return sendJSON(res, 200, {
                message: 'Student deleted successfully',
                student: deletedStudent
            });
        }

        // Unknown routes
        else {
            return sendJSON(res, 404, {
                message: 'Endpoint not found'
            });
        }
    });
});

// Start server
server.listen(8000, () => {
    console.log('Student API running at http://localhost:8000');
});
 