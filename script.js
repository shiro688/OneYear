// === Slide Logic ===
const slides = document.querySelectorAll('.slide');
const nextButtons = document.querySelectorAll('.next-btn');

let currentSlide = 0;
let typewriterStarted = false;

// === Starter Screen Logic ===
const starterScreen = document.getElementById('starter-screen');
const openPresentBtn = document.getElementById('open-present-btn');

// Music
const music = document.getElementById('bg-music');
const volumeSlider = document.getElementById('volume-slider');
music.volume = volumeSlider.value;
music.loop = true;

// Button click sound effect
const buttonClickSound = new Audio('sounds/button-click.mp3'); // Make sure to add this file

openPresentBtn.addEventListener('click', () => {
  // Animate button
  openPresentBtn.classList.add('clicked');

  // Play sound
  buttonClickSound.play();

  // Unmute and play music
  music.muted = false;
  music.volume = volumeSlider.value;
  music.play();

  // Hide starter and show slide
  setTimeout(() => {
    starterScreen.style.display = 'none';
    currentSlide = 0;
    updateSlides();
  }, 500);
});

volumeSlider.addEventListener('input', () => {
  music.volume = volumeSlider.value;
});

// === Typewriter Effect ===
function typeWriterEffect(textElementId, speed = 50) {
  const textEl = document.getElementById(textElementId);
  if (!textEl) return;
  const fullText = textEl.textContent.trim();
  textEl.textContent = '';
  let index = 0;

  function typeNextChar() {
    if (index < fullText.length) {
      textEl.textContent += fullText.charAt(index);
      index++;
      setTimeout(typeNextChar, speed);
    }
  }

  typeNextChar();
}

// === Slide Update ===
function updateSlides() {
  slides.forEach((slide, i) => {
    const isActive = i === currentSlide;
    slide.classList.toggle('active', isActive);

    if (isActive && slide.id === 'slide-8' && !typewriterStarted) {
      typewriterStarted = true;
      typeWriterEffect('typewriter-text', 50);
    }
  });
}

// === Memory Game ===
const memoryGame = document.getElementById('memory-game');
const nextBtn4 = document.getElementById('next-4');
const cardsArray = ['💖', '💖', '🌸', '🌸', '🌍', '🌍', '🥂', '🥂'];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCard(symbol) {
  const card = document.createElement('div');
  card.classList.add('memory-card');
  card.dataset.symbol = symbol;

  const cardInner = document.createElement('div');
  cardInner.classList.add('card-inner');

  const front = document.createElement('div');
  front.classList.add('front');
  front.textContent = symbol;

  const back = document.createElement('div');
  back.classList.add('back');

  cardInner.appendChild(front);
  cardInner.appendChild(back);
  card.appendChild(cardInner);

  card.addEventListener('click', flipCard);
  return card;
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

  if (isMatch) {
    disableCards();
    matchedPairs++;
    if (matchedPairs === cardsArray.length / 2) {
      nextBtn4.disabled = false;
      nextBtn4.style.backgroundColor = '#ff3d91';
      launchConfetti();
    }
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function initMemoryGame() {
  matchedPairs = 0;
  nextBtn4.disabled = true;
  nextBtn4.style.backgroundColor = '#ff69b4';
  memoryGame.innerHTML = '';

  shuffle(cardsArray).forEach(symbol => {
    memoryGame.appendChild(createCard(symbol));
  });
}

initMemoryGame();

// === Next Button Logic ===
nextButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.id === 'replayBtn') {
      currentSlide = 0;
      updateSlides();
      initMemoryGame();
      resetDistanceGame();
      return;
    }

    if (btn.id === 'next-4' && btn.disabled) return;

    currentSlide++;
    if (currentSlide >= slides.length) currentSlide = slides.length - 1;
    updateSlides();
  });
});

// === Confetti ===
function launchConfetti() {
  const confettiContainer = document.getElementById('confetti-container');
  confettiContainer.innerHTML = '';
  const colors = ['#ff69b4', '#ff1493', '#ff85b3', '#ffb6c1', '#ffc0cb'];

  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDelay = (Math.random() * 2) + 's';
    confetti.style.width = confetti.style.height = (5 + Math.random() * 10) + 'px';
    confettiContainer.appendChild(confetti);
  }

  setTimeout(() => {
    confettiContainer.innerHTML = '';
  }, 3500);
}

// === Distance Game ===
const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const goal = document.getElementById('goal');
const gameMessage = document.getElementById('game-message');
const nextBtn7 = document.getElementById('next-7');
const restartBtn = document.getElementById('restartBtn');

let playerPos = 20;
let gameOver = false;

document.addEventListener('keydown', (e) => {
  if (gameOver) return;
  if (e.key === 'ArrowRight' || e.key === ' ') {
    playerPos += 10;
    if (playerPos > 535) playerPos = 535;
    player.style.left = playerPos + 'px';
    checkCollision();
  }
});

function checkCollision() {
  const obstaclePos = obstacle.getBoundingClientRect().left;
  const playerBox = player.getBoundingClientRect();

  const collided = (
    obstaclePos < playerBox.right &&
    obstaclePos + 40 > playerBox.left
  );

  if (collided) {
    gameOver = true;
    gameMessage.textContent = "✈️ Oh no, you didn't catch my flight ): Try again?";
    obstacle.style.animation = 'none';
    restartBtn.style.display = 'inline-block';
    nextBtn7.style.display = 'none';
  } else if (playerPos >= 535) {
    gameOver = true;
    gameMessage.textContent = "💞 We finally met up again to see each other! ❤️";
    nextBtn7.style.display = 'inline-block';
    nextBtn7.disabled = false;
    nextBtn7.style.backgroundColor = '#ff3d91';
    restartBtn.style.display = 'none';
    launchConfetti();
  }
}

function resetDistanceGame() {
  playerPos = 20;
  player.style.left = '20px';
  obstacle.style.animation = '';
  gameMessage.textContent = '';
  gameOver = false;
  nextBtn7.style.display = 'none';
  nextBtn7.disabled = true;
  nextBtn7.style.backgroundColor = '#ccc';
  restartBtn.style.display = 'none';
}

restartBtn.addEventListener('click', resetDistanceGame);

nextBtn7.addEventListener('click', () => {
  document.querySelector('.slide.active').classList.remove('active');
  document.getElementById('slide-8').classList.add('active');
  if (!typewriterStarted) {
    typewriterStarted = true;
    typeWriterEffect('typewriter-text', 50);
  }
});

// === Floating Decorations ===
function createFloatingItems(slideId, count = 30) {
  const container = document.querySelector(`#${slideId} .floating-flowers`);
  if (!container) return;

  const emojis = ['🌸', '💐', '💖', '🌺', '💞', '💓'];

  for (let i = 0; i < count; i++) {
    const item = document.createElement('div');
    item.classList.add('floating-item');
    item.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    resetFloatingItem(item);
    item.addEventListener('animationend', () => resetFloatingItem(item));
    container.appendChild(item);
  }
}

function resetFloatingItem(item) {
  const emojis = ['🌸', '💐', '💖', '🌺', '💞', '💓'];
  item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  const duration = 6 + Math.random() * 6;
  const delay = Math.random() * 3;

  item.style.left = Math.random() * 100 + 'vw';
  item.style.fontSize = 16 + Math.random() * 24 + 'px';
  item.style.animationDuration = `${duration}s`;
  item.style.animationDelay = `${delay}s`;
  item.style.top = '-10vh';

  item.style.animationName = 'none';
  void item.offsetWidth;
  item.style.animationName = 'floatDown';
}

// Apply floating flowers to slides
for (let i = 2; i <= 8; i++) {
  createFloatingItems(`slide-${i}`, 25);
}
