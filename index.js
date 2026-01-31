const http = require('http');
const fs = require('fs');
const express = require('express');
const app = express();
const port = 8000;

app.get( '/', (req , res) => {
     return res.send("hello from home page")
});

app.get('/about', (req, res) => {
 return res.send("hello from about page")
});



// const myserver = http.createServer((req , res) => {
//    const log = `${Date.now()}: ${res.url()} - New Req Received`;
//     const data = fs.appendFile('log.txt', log);
//     console.log(req.headers);
//     res.end("hello from  server");
// });

const server = http.createServer(app);
server.listen(port , () => console.log("server started"));