const carouselEl = document.querySelector('#deadlockCarousel');
const timerBar = document.getElementById('timerBar');
const pauseBtn = document.getElementById('pauseBtn');
const slideInterval = 8000;

let isPaused = false;
let slideTimeout = null;

const carousel = new bootstrap.Carousel(carouselEl, {
    interval: false,
    pause: false
});

function startTimer() {
    if (slideTimeout) clearTimeout(slideTimeout);
    timerBar.style.transition = 'none';
    timerBar.style.width = '0%';
    timerBar.offsetWidth;
    timerBar.style.transition = `width ${slideInterval}ms linear`;
    timerBar.style.width = '100%';
    slideTimeout = setTimeout(() => {
        carousel.next();
    }, slideInterval);
}

function togglePause() {
    isPaused = !isPaused;
    if (isPaused) {
        clearTimeout(slideTimeout);
        slideTimeout = null;
        timerBar.style.transition = 'width 700ms ease-out';
        timerBar.style.width = '0%';
        pauseBtn.innerHTML = '<i class="bi bi-play"></i>';
    } else {
        pauseBtn.innerHTML = '<i class="bi bi-pause"></i>';
        startTimer();
    }
}

carouselEl.addEventListener('slide.bs.carousel', () =>{
    timerBar.style.transition = 'none';
    timerBar.style.width = '0%';
});

carouselEl.addEventListener('slid.bs.carousel', () => {
    if (!isPaused) startTimer();
});

pauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePause();
});

startTimer();