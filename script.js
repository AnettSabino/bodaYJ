const audio = document.getElementById("audio");

const playPause = document.getElementById("playPause");

const backward = document.getElementById("backward");

const forward = document.getElementById("forward");

const progressBar = document.getElementById("progressBar");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

const startOverlay =
document.getElementById("startOverlay");

/* ========================= */
/* INICIAR */
/* ========================= */

startOverlay.addEventListener("click", () => {

    audio.play();

    playPause.innerHTML = "❚❚";

    startOverlay.style.opacity = "0";

    setTimeout(() => {

        startOverlay.style.display = "none";

    }, 1000);

});

/* ========================= */
/* PLAY / PAUSE */
/* ========================= */

playPause.addEventListener("click", () => {

    if(audio.paused){

        audio.play();

        playPause.innerHTML = "❚❚";

    }else{

        audio.pause();

        playPause.innerHTML = "►";
    }

});

/* ========================= */
/* ADELANTAR */
/* ========================= */

forward.addEventListener("click", () => {

    audio.currentTime += 10;
});

/* ========================= */
/* RETROCEDER */
/* ========================= */

backward.addEventListener("click", () => {

    audio.currentTime -= 10;
});

/* ========================= */
/* BARRA */
/* ========================= */

audio.addEventListener("timeupdate", () => {

    progressBar.max = audio.duration;

    progressBar.value = audio.currentTime;

    currentTime.textContent =
    formatTime(audio.currentTime);

    duration.textContent =
    formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {

    audio.currentTime = progressBar.value;
});

/* ========================= */
/* TIEMPO */
/* ========================= */

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

/* ========================= */
/* COUNTDOWN */
/* ========================= */

const weddingDate =
new Date("December 19, 2026 13:00:00").getTime();

const timer = setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;

}, 1000);