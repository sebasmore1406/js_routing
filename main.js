// Importando el archivo server.js (no necesita extensión)
var server = require('./server');
var router = require('./router');
var requestHandlers = require('./handlers');

var handle = {};

handle['/']       = requestHandlers.main;
handle['/newAIBot']  = requestHandlers.newAIBot;
handle['/musicPlayer'] = requestHandlers.musicPlayer;
handle['/videoPlayer'] = requestHandlers.videoPlayer;
handle['/coffeeBrewer'] = requestHandlers.coffeeBrewer;
handle['/cats']   = requestHandlers.cats;
handle['/downloads']   = requestHandlers.downloads;

// Ejecutamos la función que crea el servidor
server.serverStart(router.route, handle);