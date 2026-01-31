const http = require("http");

const myserver = http.createServer((_req , res) => {
    console.log("server started");
    res.end("hello from server");
});

myserver.listen(8000, () => console.log("server started!"));