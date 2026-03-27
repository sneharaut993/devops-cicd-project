const http = require('http');

const server = http.createServer((req, res) => {
    res.write("Hello Sneha! CI/CD pipeline is working 🚀");
    res.end();
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
