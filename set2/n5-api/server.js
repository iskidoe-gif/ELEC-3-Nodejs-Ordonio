
const http = require('http');

// Sample student data
let students = [
    { id: 1, name: 'Juan Tow Trei', age: 21, course: 'BSIT' },
    { id: 2, name: 'Lancelot', age: 20, course: 'BSCS' },
    { id: 3, name: 'Pedro Yin', age: 22, course: 'BSIT' }
];

// JSON response helper
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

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

// Create server
const server = http.createServer(async (req, res) => {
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
    // Other methods and routes will be added in Part 2.
    else {
        return sendJSON(res, 404, {
            message: 'Endpoint not found'
        });
    }
});

// Start server
server.listen(8000, () => {
    console.log('Student API running at http://localhost:8000');
});
