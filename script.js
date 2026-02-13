const mainImage = document.getElementById('main-image');
const noseTrigger = document.getElementById('nose-trigger');
const heartContainer = document.getElementById('heart-container');
const instructionText = document.getElementById('instruction-text');
const proposalSection = document.getElementById('proposal-section');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');

let interactionCount = 0;

// Single click for heart effects
mainImage.addEventListener('click', (e) => {
    createHeartExplosion(e.clientX, e.clientY);
});

// Single click on the image triggers the proposal directly on this final page
mainImage.addEventListener('click', (e) => {
    if (interactionCount === 0) {
        handleInteraction(e.clientX, e.clientY);
    }
});

// Mobile support
let lastTap = 0;
mainImage.addEventListener('touchstart', (e) => {
    const currentTime = new Date().getTime();
    if (currentTime - lastTap < 500 && currentTime - lastTap > 0) {
        handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
    }
    lastTap = currentTime;
});

function handleInteraction(x, y) {
    createHeartExplosion(x, y);

    if (interactionCount === 0) {
        setTimeout(showProposal, 1000);
        interactionCount++;
    }
}

function showProposal() {
    instructionText.classList.add('hidden');
    proposalSection.classList.remove('hidden');
}

function createHeartExplosion(x, y) {
    const heartIcons = ['❤️', '💖', '💗', '💓', '✨', '🌸', '🌹'];
    const count = 30;

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerText = heartIcons[Math.floor(Math.random() * heartIcons.length)];

        const angle = Math.random() * Math.PI * 2;
        const velocity = 150 + Math.random() * 250;
        const tx = Math.cos(angle) * velocity + 'px';
        const ty = Math.sin(angle) * velocity + 'px';
        const rot = (Math.random() * 360) + 'deg';

        heart.style.setProperty('--tx', tx);
        heart.style.setProperty('--ty', ty);
        heart.style.setProperty('--rot', rot);

        heart.style.left = (x || window.innerWidth / 2) + 'px';
        heart.style.top = (y || window.innerHeight / 2) + 'px';

        heartContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    }

    mainImage.style.transform = 'scale(1.1) rotate(5deg)';
    setTimeout(() => {
        mainImage.style.transform = 'scale(1) rotate(0deg)';
    }, 150);
}

// "No" button escaping
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

// "Yes" success
yesBtn.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <h1>Yaaaay! ❤️<br>I Love You Too!</h1>
        <div id="final-hearts"></div>
    `;
    document.body.appendChild(overlay);
    setInterval(() => createHeartExplosion(), 300);
});
