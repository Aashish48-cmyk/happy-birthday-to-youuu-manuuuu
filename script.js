function openGift() {
  document.getElementById('overlay').classList.add('active');
}

function closeGift() {
  document.getElementById('overlay').classList.remove('active');
}

// close when clicking outside the box
document.getElementById('overlay').addEventListener('click', function (e) {
  if (e.target === this) closeGift();
});

// ---------- Emoji Rain ----------
const emojis = ['🎈', '🍫', '🎂', '❤️', '💖', '🎉', '🥳', '💝'];

function createEmoji() {
  const el = document.createElement('div');
  el.classList.add('emoji-rain');
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  const left = Math.random() * 100;
  el.style.left = left + 'vw';

  const fallDuration = 5 + Math.random() * 6; // seconds
  const swayDuration = 2 + Math.random() * 2;
  const size = 20 + Math.random() * 20;

  el.style.fontSize = size + 'px';
  el.style.animationDuration = fallDuration + 's, ' + swayDuration + 's';

  document.body.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, fallDuration * 1000);
}

setInterval(createEmoji, 300);

// initial burst
for (let i = 0; i < 15; i++) {
  setTimeout(createEmoji, i * 150);
}