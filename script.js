// Boutons du lecteur

const playButton = document.getElementById("play-btn");
const pauseButton = document.getElementById("pause-btn");
const nextButton = document.getElementById("next-btn");

// Barre de progression

const progressBar = document.getElementById("progress-bar");

// Informations

const songTitle = document.getElementById("song-title");
const artistName = document.getElementById("artist-name");

// Événements temporaires

playButton.addEventListener("click", () => {
    console.log("Play");
});

pauseButton.addEventListener("click", () => {
    console.log("Pause");
});

nextButton.addEventListener("click", () => {
    console.log("Next");
});

progressBar.addEventListener("input", () => {
    console.log(progressBar.value);
});