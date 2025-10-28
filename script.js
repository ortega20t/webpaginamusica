// 🎵 Reproductor
const playPause = document.getElementById('playPause');
const song = document.getElementById('song');
let playing = false;

playPause.addEventListener('click', () => {
  if (playing) {
    song.pause();
    playPause.classList.remove('paused');
  } else {
    song.play();
    playPause.classList.add('paused');
  }
  playing = !playing;
});

// ❄️ Copos de nieve
const snowContainer = document.getElementById('snow');
for (let i = 0; i < 80; i++) {
  const flake = document.createElement('div');
  flake.classList.add('flake');
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.animationDuration = 5 + Math.random() * 10 + 's';
  flake.style.opacity = Math.random();
  flake.style.width = flake.style.height = 4 + Math.random() * 8 + 'px';
  snowContainer.appendChild(flake);
}

const style = document.createElement('style');
style.textContent = `
  .flake {
    position: absolute;
    top: -10px;
    background: white;
    border-radius: 50%;
    animation: fall linear infinite;
  }
  @keyframes fall {
    to {
      transform: translateY(110vh);
    }
  }
`;
document.head.appendChild(style);

// 🎁 Interactividad del regalo
const giftBox = document.getElementById('giftBox');
const letter = document.getElementById('letter');
const closeBtn = document.querySelector('.close-btn');

giftBox.addEventListener('click', () => {
  letter.classList.add('open');
});

closeBtn.addEventListener('click', () => {
  letter.classList.remove('open');
});
