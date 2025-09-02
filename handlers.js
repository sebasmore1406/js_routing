function main(){
    console.log('Handler for root requested...');
}

function newAIBot(){
    console.log('Handler for new AI bot requested...');
}

function musicPlayer(){
    console.log('Handler for music player requested...');
}

function videoPlayer(){
    console.log('Handler for video player requested...');
}

function coffeeBrewer(){
    console.log('Handler for coffee brewer requested...');
}

function cats(){
    console.log('Handler for cats requested...');
}

function downloads(){
    console.log('Handler for downloads requested...');
}

exports.newAIBot = newAIBot;
exports.musicPlayer = musicPlayer;
exports.videoPlayer = videoPlayer;
exports.coffeeBrewer = coffeeBrewer;
exports.cats = cats;
exports.downloads = downloads;