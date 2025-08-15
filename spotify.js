
// Ani-BG------------------------------------------------

let currentOpacity = 0;
let currentBlur = 5;
let animationInterval;


const likedContainer = document.getElementById('liked');
const backgroundContainer = document.getElementById('bg-layer');
likedContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, #7F73F5, #000)`;
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


const wkndContainer = document.getElementById('wknd');
wkndContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/bwknd.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});



const madiContainer = document.getElementById('madison');
madiContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/bbeer.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


const rafiContainer = document.getElementById('Rafi');
rafiContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/brafi.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


const kumarContainer = document.getElementById('kumar');
kumarContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/bkumar.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});



const asContainer = document.getElementById('as');
asContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/barijit.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


const sgContainer = document.getElementById('sg');
sgContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/bshreya.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


const selenaContainer = document.getElementById('selena');
selenaContainer.addEventListener('mouseenter', () => {

    backgroundContainer.style.backgroundColor = 'black';
    backgroundContainer.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), black), url('singers/bselena.jpg')`;
    backgroundContainer.style.webkitBackdropFilter = `blur(5px)`
    currentOpacity = 0;
    currentBlur = 5;
    animationInterval = setInterval(() => {
        backgroundContainer.style.backdropFilter = `blur(5px)`;
        backgroundContainer.style.webkitBackdropFilter = `blur(5px)`;
        if (currentOpacity < 1) {
            currentOpacity += 0.02;
        }
        if (currentBlur > 0) {
            currentBlur -= 0.1;
        }
        backgroundContainer.style.opacity = currentOpacity;
        backgroundContainer.style.filter = `blur(${currentBlur}px)`;
        if (currentOpacity >= 1 && currentBlur <= 0) {
            clearInterval(animationInterval);
        }
    }, 20);
});


// TP=-----------------------------------------------------

const gf = document.getElementById('gf');
gf.addEventListener('click', () => {
    alert('You Dont have One')
})

// Audio--------------------------------------------------------

const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const progressBarWrapper = document.querySelector('.progress-bar-wrapper');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');


function togglePlayPause() {
    if (audioPlayer.paused || audioPlayer.ended) {
        audioPlayer.play();
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
    } else {
        audioPlayer.pause();
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
    }
}


function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}


function updateProgress() {
    const { duration, currentTime } = audioPlayer;
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}


function setInitialDuration() {
    durationEl.textContent = formatTime(audioPlayer.duration);
}

playPauseBtn.addEventListener('click', togglePlayPause);

audioPlayer.addEventListener('timeupdate', updateProgress);

progressBarWrapper.addEventListener('click', setProgress);

audioPlayer.addEventListener('loadedmetadata', setInitialDuration);

audioPlayer.addEventListener('ended', () => {
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    progressBar.style.width = '0%';
    currentTimeEl.textContent = '0:00';
});