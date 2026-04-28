const emojis = ['🚀', '🍕', '🎉', '🌟', '🎮', '💡', '🔥', '💎'];
let cards = [...emojis, ...emojis];

let flippedCards = [];
let matchedCards = 0;
let moves = 0;
let isBoardLocked = false;

const gameBoard = document.getElementById('game-board');
const movesEl = document.getElementById('moves');
const matchesEl = document.getElementById('matches');
const resetBtn = document.getElementById('reset-btn');
const modal = document.getElementById('win-modal');
const finalMovesEl = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

const startScreen = document.getElementById('start-screen');
const authorizeBtn = document.getElementById('authorize-btn');

const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle-btn');
let isMusicPlaying = false;
let hasInteracted = false;

function startMusic() {
    if (!hasInteracted) {
        hasInteracted = true;
        if (isMusicPlaying) {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
        }
    }
}
document.body.addEventListener('click', startMusic, { once: true });

musicToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMusicPlaying = !isMusicPlaying;
    hasInteracted = true;
    
    if (isMusicPlaying) {
        bgMusic.play().catch(e => console.log("Audio play failed:", e));
        musicToggleBtn.textContent = '🔊';
    } else {
        bgMusic.pause();
        musicToggleBtn.textContent = '🔈';
    }
});

function initGame() {
    matchedCards = 0;
    moves = 0;
    flippedCards = [];
    isBoardLocked = false;
    
    movesEl.textContent = moves;
    matchesEl.textContent = matchedCards;
    modal.classList.add('hidden');
    
    // Shuffle cards
    cards.sort(() => Math.random() - 0.5);
    
    // Render board
    gameBoard.innerHTML = '';
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = emoji;
        card.dataset.index = index;
        
        const cardBack = document.createElement('div');
        cardBack.classList.add('card-face', 'card-back');
        
        const cardFront = document.createElement('div');
        cardFront.classList.add('card-face', 'card-front');
        cardFront.textContent = emoji;
        
        card.appendChild(cardBack);
        card.appendChild(cardFront);
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (isBoardLocked) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('match')) return;

    this.classList.add('flip');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        movesEl.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.value === card2.dataset.value;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('match');
    flippedCards[1].classList.add('match');
    
    matchedCards++;
    matchesEl.textContent = matchedCards;
    
    flippedCards = [];

    if (matchedCards === emojis.length) {
        setTimeout(showWinModal, 500);
    }
}

function unflipCards() {
    isBoardLocked = true;

    setTimeout(() => {
        flippedCards[0].classList.remove('flip');
        flippedCards[1].classList.remove('flip');
        
        flippedCards = [];
        isBoardLocked = false;
    }, 1000);
}

function showWinModal() {
    finalMovesEl.textContent = moves;
    modal.classList.remove('hidden');
}

resetBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Start game
authorizeBtn.addEventListener('click', () => {
    // Play music when authorized
    if (!hasInteracted) {
        hasInteracted = true;
        isMusicPlaying = true;
        bgMusic.play().catch(e => console.log("Audio play failed:", e));
        musicToggleBtn.textContent = '🔊';
    }
    
    // Hide start screen with animation
    startScreen.classList.add('hide');
    
    // Initialize game while screen is fading
    initGame();
    
    // Remove start screen after animation finishes
    setTimeout(() => {
        startScreen.style.display = 'none';
    }, 600);
});
