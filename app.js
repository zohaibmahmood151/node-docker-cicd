
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <h1>Hello from Node.js!</h1>
        <h2>My Docker CI/CD Project</h2>
        <p>Successfully deployed on AWS EC2.</p>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
