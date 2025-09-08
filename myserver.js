const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.write("Hello! This is a response from the server.\n");
    res.end("Server says: Request completed!");
});

server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});
