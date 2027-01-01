const slides = document.querySelectorAll('.slider img');
const dotsContainer = document.getElementById('navButtons');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const container = document.querySelector('.container');
const interval = 4000; // time between automatic slide changes (ms)
let currentSlide = 0;
let timer = null;

// Show slide n. direction = 1 slides the new image in from the right,
// -1 slides it in from the left.
function changeSlide(n, direction = 1) {
    const next = (n + slides.length) % slides.length; // wrap around
    if (next === currentSlide) {
        return;
    }

    const incoming = slides[next];
    const outgoing = slides[currentSlide];

    // Park the incoming image on the side it enters from, without animating.
    incoming.style.transition = 'none';
    incoming.style.transform = `translateX(${direction * 100}%)`;
    void incoming.offsetWidth; // force a reflow so the start position sticks
    incoming.style.transition = '';
    incoming.style.transform = '';
    incoming.classList.add('active');

    // Move the outgoing image out to the opposite side.
    outgoing.classList.remove('active');
    outgoing.style.transform = `translateX(${-direction * 100}%)`;

    dotsContainer.children[currentSlide].classList.remove('active');
    dotsContainer.children[currentSlide].removeAttribute('aria-current');
    dotsContainer.children[next].classList.add('active');
    dotsContainer.children[next].setAttribute('aria-current', 'true');

    currentSlide = next;
}

function showNext() {
    changeSlide(currentSlide + 1, 1);
}

function showPrevious() {
    changeSlide(currentSlide - 1, -1);
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(showNext, interval);
}

function setupDots() {
    slides.forEach((slide, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'line';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => {
            changeSlide(i, i > currentSlide ? 1 : -1);
            startTimer();
        });
        dotsContainer.appendChild(dot);
    });

    dotsContainer.children[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].setAttribute('aria-current', 'true');
}

prevButton.addEventListener('click', () => {
    showPrevious();
    startTimer();
});

nextButton.addEventListener('click', () => {
    showNext();
    startTimer();
});

// Left / right arrow keys
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        showPrevious();
        startTimer();
    } else if (event.key === 'ArrowRight') {
        showNext();
        startTimer();
    }
});

// Swipe on touch screens
let touchStartX = null;
container.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX;
}, { passive: true });

container.addEventListener('touchend', (event) => {
    if (touchStartX === null) {
        return;
    }
    const distance = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 40) {
        return;
    }
    if (distance < 0) {
        showNext();
    } else {
        showPrevious();
    }
    startTimer();
});

setupDots();
startTimer();
