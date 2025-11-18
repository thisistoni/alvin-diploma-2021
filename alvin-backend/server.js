/* Aufsetzen des Servers */
const http = require('http');
const app = require('./app');
const config = require('./config');

/*  
    Port festlegen
    in der .env Datei einfügen:
    PORT=wunschport
*/
const port = config.port || 3001;

const server = http.createServer(app);

server.listen(port);