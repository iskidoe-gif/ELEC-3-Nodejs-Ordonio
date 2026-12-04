//  Jonathan L. Ordonio
//  IV-BSIT-B
//  N4 - Basic HTTP Server
//  Dec. 4,2026


const http = require('http');

const server = http.createServer((req, res) => {

    // Home Page
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>Welcome to My Home Page</h1>
            <p>Name: JONATHAN L. ORDONIO</p>
            <p>Section: IV-BSIT-B</p>
        `);
    }

    // About Page
    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>About Me</h1>
            <p>Hello! I am a student learning Node.js and web development. I Love Playing Online Games.</p>
            <p>I am 21 years old.</p>
            <p>Thank you for visiting my website!</p>
        `);
    }

    // Contact Page
    else if (req.url === '/contact') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>Contact Me</h1>
            <p>Email: Brandonordonio123@gmail.com</p>
            <p>Phone: 09123456789</p>
            <p>Thank you for visiting my website!</p>
        `);
    }

    // Temporary response for other URLs
    else {
        res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8'
        });

        res.end('Page not found');
    }

});

// Start server
server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});