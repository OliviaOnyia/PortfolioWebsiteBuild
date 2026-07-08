const tracks =
document.querySelectorAll(".track");

const player =
document.getElementById("audio-player");

const title =
document.getElementById("track-title");

const description =
document.getElementById("track-description");

const artwork =
document.getElementById("album-art");

tracks.forEach(track=>{

track.addEventListener("click",()=>{

title.textContent=

track.dataset.title;

description.textContent=

track.dataset.description;

player.src=

track.dataset.audio;

artwork.src=

track.dataset.image;

player.play();

});

});