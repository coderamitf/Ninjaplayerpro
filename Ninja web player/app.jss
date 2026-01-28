const player = document.getElementById("audioPlayer");

function playSong(file) {
  player.src = file;
  player.play();
}
