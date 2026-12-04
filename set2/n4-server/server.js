
// N4: Basic HTTP Server
//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N3 - File Manager with fs and path
//  Nov. 28, 2026
const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end('<h1>Welcome to Jonathan Server!</h1>');
});

// Start server on port 8000
server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});