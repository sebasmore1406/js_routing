// Iniciamos los módulos de http y url
var http = require('http');
var url  = require('url');

// Se crea la función para iniciar el servidor y se escuchan peticiones en el puerto 1406
function serverStart(route, handler){
    function onRequest(request, response){
        var pathName = url.parse(request.url).pathname;
        console.log(`Request for ${pathName} received...`);

        route(handler, pathName);

        console.log('Request received...');
        response.writeHead(200, {'Content-Type': 'text/html'});
        response.write('<h1> El server muy cool de Sebas </h1>');
        response.end();
    }

    //Creando módulos
    http.createServer(onRequest).listen(1406);
    console.log('Server Started...');
}

exports.serverStart = serverStart;