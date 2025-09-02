function route(handler, pathName){
    console.log(`About to route a request for ${pathName}`);
    console.log(`Handling to ${handler}`);
}

exports.route = route;