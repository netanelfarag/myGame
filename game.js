// --- STAGES & CARDS DATA ---
const STAGES = [
    {
        num: 1,
        name: "חימום",
        emoji: "🌡️",
        desc: "פלירטוט, נשיקות ומגע ראשוני עם רמז מיני.",
        cards: [
            { text: "הביטו זה לזו בעיניים והתמסרו לנשיקה צרפתית עמוקה, רטובה ומלאת תשוקה.", timer: 60 },
            { text: "רדו לצוואר של הפרטנר בנשיקות חמות, ועלו לתנוך האוזן עם נשיכה קטנה ומגרה.", timer: 60 },
            { text: "לחשו לפרטנר באוזן בקול סקסי ונמוך את הפנטזיה המינית הכי פרועה שלכם.", timer: 90 },
            { text: "לטפו את הישבן של הפרטנר בחושניות והצמידו אותו אליכם הכי חזק שאפשר.", timer: 60 },
            { text: "לטפו ומעכו את האזורים הרגישים מעל הבגדים, ותנו ביס קטן ושובב בשפה התחתונה.", timer: 90 },
            { text: "טפסו מעל הפרטנר והתחככו בגוף שלו באיטיות תוך כדי נשיקות לוהטות.", timer: 120 }
        ]
    },
    {
        num: 2,
        name: "התפשטות",
        emoji: "👗",
        desc: "הסרת בגדים הדרגתית ומגע ישיר ומגרה.",
        cards: [
            { text: "הפשיטו את החולצה של הפרטנר באיטיות, ונשקו כל סנטימטר של עור שנחשף.", timer: 60 },
            { text: "בצעו סטריפטיז איטי ומפתה במיוחד מול הפרטנר והסירו פריט לבוש אחד.", timer: 90 },
            { text: "רדו לברכיים והשתמשו בשיניים בלבד כדי להפשיט את המכנסיים/חצאית של הפרטנר.", timer: 120 },
            { text: "שחררו את החזייה או הגופייה של הפרטנר, ולקקו ונשקו את החזה והכתפיים החשופים.", timer: 90 },
            { text: "הורידו את התחתונים של הפרטנר באיטיות מורטת עצבים, ולקקו בעדינות את המפשעה.", timer: 120 },
            { text: "זחלו מעל הפרטנר העירום והשאירו שובל נשיקות חמות על כל סנטימטר בגופו.", timer: 120 }
        ]
    },
    {
        num: 3,
        name: "מגע אינטימי",
        emoji: "🔥",
        desc: "מגע מיני ישיר, מעורר ומפורש.",
        cards: [
            { text: "שלחו יד חמה ישירות לאיבר המין החשוף של הפרטנר ולטפו אותו בחושניות.", timer: 120 },
            { text: "עצמו עיניים ותנו לפרטנר חופש מוחלט לחקור וללטף לכם את הגוף כרצונו.", timer: 120 },
            { text: "מרחו שמן עיסוי חם והעניקו לפרטנר עיסוי ארוטי ומסעיר בכל הגוף והישבן.", timer: 180 },
            { text: "לקקו ונשקו את הפטמות של הפרטנר, ובמקביל לטפו את איבר מינו בחושניות.", timer: 120 },
            { text: "התיישבו על הפרטנר פנים אל פנים והתחככו בלהט גוף אל גוף עירום.", timer: 90 },
            { text: "החדירו אצבע רטובה וחמה לתוך איבר המין של הפרטנר וענגו אותו בקצב מחרמן.", timer: 120 }
        ]
    },
    {
        num: 4,
        name: "סקס אוראלי",
        emoji: "💋",
        desc: "פינוקים אוראליים עמוקים ומענגים במיוחד.",
        cards: [
            { text: "רדו לפרטנר ברעב ובתשוקה, וענגו את איבר מינו עם השפתיים והלשון בלהט.", timer: 180 },
            { text: "שכבו לאחור ותיהנו מפינוק אוראלי רטוב מהפרטנר. כוונו אותו למה שעושה לכם טוב.", timer: 180 },
            { text: "כנסו לתנוחת 69 מחרמנת ולקקו, מצצו וענגו זה את זו בו-זמנית בטירוף חושים.", timer: 120 },
            { text: "רדו לברכיים מול הפרטנר העומד, והעניקו לו פינוק אוראלי חם וחושני מלמטה.", timer: 180 },
            { text: "ענגו את איבר המין של הפרטנר עם השפתיים והלשון, ובמקביל אוננו לו עם היד.", timer: 180 },
            { text: "בזמן הפינוק האוראלי, השתמשו בלשון כדי ללטף וללקק גם את אשכיו / דגדגן.", timer: 180 }
        ]
    },
    {
        num: 5,
        name: "פינוקים מתקדמים",
        emoji: "😈",
        desc: "אוראלי מתקדם, אצבעות, ומשחקים אנאליים.",
        isDual: true,
        maleCards: [
            { text: "רד לאישה שלך, פתח את רגליה ולקק בטירוף מהדגדגן ועד פי הטבעת ובחזרה.", timer: 120 },
            { text: "החלק אצבע רטובה ומשומנת לתוך פי הטבעת של האישה שלך, ופנק אותה מלפנים בפה.", timer: 180 },
            { text: "רד לאישה שלך בטירוף, ובמקביל החדר אצבע עמוק ובאיטיות לתוך התחת שלה.", timer: 180 },
            { text: "עסה בעדינות עם שמן את פי הטבעת של האישה שלך, והחלק אצבע או שתיים פנימה.", timer: 180 }
        ],
        femaleCards: [
            { text: "התיישבי ישירות מעל הפנים של הגבר שלך, ותני לו ללקק אותך כשאת שולטת בקצב.", timer: 120 },
            { text: "מצצי לגבר שלך בטירוף עד שהוא על סף גמירה – ואז עצרי והביטי בעיניו.", timer: 180 },
            { text: "אונני לגבר שלך עם יד אחת, ובמקביל ענגי את קצה הפין שלו בפה רטוב וחם.", timer: 180 },
            { text: "רדי לגבר שלך בחושניות, ובמקביל לטפי ועסי את אשכיו בעדינות ובלט.", timer: 180 }
        ]
    },
    {
        num: 6,
        name: "סקס אנאלי",
        emoji: "🍑",
        desc: "סקס אנאלי לוהט ומלא תשוקה.",
        cards: [
            { text: "קחו המון חומר סיכה, והתחילו לעשות סקס אנאלי לוהט, עמוק ומלא תשוקה למשך 15 דקות.", timer: 900 }
        ]
    },
    {
        num: 7,
        name: "שיא - סקס חופשי",
        emoji: "💥",
        desc: "סקס חופשי ופראי ללא חוקים וללא שעונים.",
        cards: [
            { text: "השתוללו בסקס פראי ללא חוקים וללא שעונים בכל תנוחה שתרצו – עד ששניכם גומרים ביחד! 🔥💦", timer: null }
        ]
    }
];;

// --- SOUND MANAGER (WEB AUDIO API SYNTHESIZER) ---
class SoundManager {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playClick() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
    }

    playFlip() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
    }

    playTick() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
    }

    playDone() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();

        // Double note majestic chime
        const playChime = (freq, delay, duration) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

            gain.gain.setValueAtTime(0, this.ctx.currentTime + delay);
            gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + delay + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + delay);
            osc.stop(this.ctx.currentTime + delay + duration);
        };

        playChime(523.25, 0, 1.0); // C5
        playChime(659.25, 0.15, 1.2); // E5
        playChime(783.99, 0.3, 1.5); // G5
        playChime(1046.5, 0.45, 2.0); // C6
    }
}

const sounds = new SoundManager();

// --- STATE MANAGEMENT ---
let gameState = {
    currentStageIdx: 0,
    currentCards: [],
    maleCards: [],
    femaleCards: [],
    drawnCount: 0,
    currentCardData: null,
    currentActor: "גבר", // alternating actor "גבר" / "אישה"
    cardFlipped: false,
    timerInterval: null,
    timerSecondsLeft: 0,
    timerTotalSeconds: 0,
    timerIsPlaying: false,
    stage5ActiveCardOwner: null // "male" or "female" in stage 5
};

// Helper: Shuffle Array
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Helper: Format Timer (MM:SS)
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Generate Sparkles/Background particles
function createParticles() {
    const container = document.getElementById('particles-container');
    container.innerHTML = '';
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random properties
        const size = Math.random() * 8 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 6 + 6}s`;
        particle.style.animationDelay = `${Math.random() * 8}s`;

        container.appendChild(particle);
    }
}

// --- NAVIGATION & UI UPDATES ---
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    sounds.playClick();
}

// Init a new stage
function startStage(stageIdx) {
    gameState.currentStageIdx = stageIdx;
    const stage = STAGES[stageIdx];

    // Set body background stage class
    document.body.className = '';
    document.body.classList.add(`stage-${stage.num}`);

    // Set stage intro text
    document.getElementById('stage-intro-num').innerText = `שלב ${stage.num}`;
    document.getElementById('stage-intro-title').innerText = stage.name;
    document.getElementById('stage-intro-emoji').innerText = stage.emoji;
    document.getElementById('stage-intro-desc').innerText = stage.desc;

    // Prepare stage cards
    if (stage.isDual) {
        gameState.maleCards = shuffleArray(stage.maleCards);
        gameState.femaleCards = shuffleArray(stage.femaleCards);
        gameState.drawnCount = 0;
    } else {
        gameState.currentCards = shuffleArray(stage.cards);
        gameState.drawnCount = 0;
    }

    showScreen('screen-stage-intro');
}

// Enter the active game screen
function enterStageGameplay() {
    const stage = STAGES[gameState.currentStageIdx];

    // Set Header Badge
    document.getElementById('game-stage-badge').innerText = `שלב ${stage.num}: ${stage.name} ${stage.emoji}`;

    // Update Remaining Deck Counter
    updateRemainingCountUI();

    // Reset Card Visual State
    resetCardVisuals();

    // Toggle Deck Views (Standard vs Dual Stage 5)
    if (stage.isDual) {
        document.getElementById('standard-deck-view').classList.add('hidden');
        document.getElementById('dual-deck-view').classList.remove('hidden');

        // Ensure both mini-cards are visually reset
        const mCard = document.getElementById('male-card');
        const fCard = document.getElementById('female-card');
        mCard.classList.remove('flipped');
        fCard.classList.remove('flipped');

        // Block interaction of empty piles
        updateDualPilesStatus();
    } else {
        document.getElementById('standard-deck-view').classList.remove('hidden');
        document.getElementById('dual-deck-view').classList.add('hidden');
    }

    // Hide Timer Initially
    hideTimer();

    // Adjust Action Buttons
    document.getElementById('btn-skip').classList.add('hidden');
    document.getElementById('btn-next-action').classList.add('hidden');
    document.getElementById('btn-next-stage').classList.add('hidden');

    showScreen('screen-game');
}

// Update remaining card counter UI
function updateRemainingCountUI() {
    const stage = STAGES[gameState.currentStageIdx];
    let remaining = 0;

    if (stage.isDual) {
        remaining = gameState.maleCards.length + gameState.femaleCards.length;
    } else {
        remaining = gameState.currentCards.length - gameState.drawnCount;
    }

    document.getElementById('cards-remaining').innerText = remaining;
}

// Reset standard card elements
function resetCardVisuals() {
    const cardElement = document.getElementById('main-card');
    cardElement.classList.remove('flipped');
    gameState.cardFlipped = false;
}

// --- STANDARD CARD FLIPPING AND DRAWING ---
function handleStandardCardClick() {
    if (gameState.cardFlipped) return; // already flipped

    const stage = STAGES[gameState.currentStageIdx];
    if (gameState.drawnCount >= gameState.currentCards.length) return;

    // Draw card
    const cardData = gameState.currentCards[gameState.drawnCount];
    gameState.currentCardData = cardData;
    gameState.drawnCount++;

    // Update actor role text
    const actorEl = document.getElementById('task-actor');
    if (stage.num >= 6) {
        actorEl.innerText = "ביחד 🔥";
    } else {
        actorEl.innerText = `תור: ${gameState.currentActor}`;
    }

    // Update task text
    document.getElementById('task-text').innerText = cardData.text;

    // Flip Animation
    const cardElement = document.getElementById('main-card');
    cardElement.classList.add('flipped');
    gameState.cardFlipped = true;
    sounds.playFlip();

    // Alternate Actor for next draw
    gameState.currentActor = gameState.currentActor === "גבר" ? "אישה" : "גבר";

    // Handle Timer
    if (cardData.timer) {
        startTimer(cardData.timer);
    } else {
        hideTimer();
    }

    // Show Action Buttons
    setTimeout(() => {
        updateRemainingCountUI();
        document.getElementById('btn-skip').classList.remove('hidden');
        checkStageCompletionButton();
    }, 600);
}

// --- DUAL PILES CLICK HANDLERS (STAGE 5) ---
function handleDualPileClick(gender) {
    if (gameState.cardFlipped) return; // a card is already active

    const stage = STAGES[gameState.currentStageIdx];
    let cardData = null;
    let cardElement = null;
    let textElement = null;

    if (gender === 'male') {
        if (gameState.maleCards.length === 0) return;
        cardData = gameState.maleCards.shift();
        cardElement = document.getElementById('male-card');
        textElement = document.getElementById('male-task-text');
        gameState.stage5ActiveCardOwner = 'male';
    } else {
        if (gameState.femaleCards.length === 0) return;
        cardData = gameState.femaleCards.shift();
        cardElement = document.getElementById('female-card');
        textElement = document.getElementById('female-task-text');
        gameState.stage5ActiveCardOwner = 'female';
    }

    gameState.currentCardData = cardData;
    textElement.innerText = cardData.text;

    // Flip Card
    cardElement.classList.add('flipped');
    gameState.cardFlipped = true;
    sounds.playFlip();

    // Dim the non-active deck
    const oppositeDeck = gender === 'male' ? '.female-deck' : '.male-deck';
    document.querySelector(oppositeDeck).style.opacity = '0.3';
    document.querySelector(oppositeDeck).style.pointerEvents = 'none';

    // Timer
    if (cardData.timer) {
        startTimer(cardData.timer);
    } else {
        hideTimer();
    }

    // Show Buttons
    setTimeout(() => {
        updateRemainingCountUI();
        document.getElementById('btn-skip').classList.remove('hidden');
        checkStageCompletionButton();
    }, 600);
}

// Lock/Unlock/Style Dual piles based on what is left
function updateDualPilesStatus() {
    const maleDeckEl = document.querySelector('.male-deck');
    const femaleDeckEl = document.querySelector('.female-deck');

    maleDeckEl.style.opacity = '1';
    maleDeckEl.style.pointerEvents = 'auto';
    femaleDeckEl.style.opacity = '1';
    femaleDeckEl.style.pointerEvents = 'auto';

    if (gameState.maleCards.length === 0) {
        maleDeckEl.style.opacity = '0.2';
        maleDeckEl.style.pointerEvents = 'none';
        document.querySelector('.male-deck .card-instruction-text').innerText = "ריק";
    }
    if (gameState.femaleCards.length === 0) {
        femaleDeckEl.style.opacity = '0.2';
        femaleDeckEl.style.pointerEvents = 'none';
        document.querySelector('.female-deck .card-instruction-text').innerText = "ריק";
    }
}

// Next Action click (resets active flipped card to draw next)
function handleNextAction() {
    stopTimer();
    sounds.playClick();

    const stage = STAGES[gameState.currentStageIdx];

    if (stage.isDual) {
        // Unflip both mini decks
        document.getElementById('male-card').classList.remove('flipped');
        document.getElementById('female-card').classList.remove('flipped');

        // Reset opacities & events
        updateDualPilesStatus();
        gameState.stage5ActiveCardOwner = null;
    } else {
        // Unflip standard deck
        resetCardVisuals();
    }

    gameState.cardFlipped = false;
    gameState.currentCardData = null;

    // Hide buttons until next flip
    document.getElementById('btn-skip').classList.add('hidden');
    document.getElementById('btn-next-action').classList.add('hidden');

    // If standard stage and cards are fully drawn, check if we need to show stage completion
    checkStageCompletionButton();
}

// Skip button action
function handleSkipCard() {
    if (!confirm("בטוח שתרצו לדלג על משימה זו? 🤫")) return;
    handleNextAction();
}

// Check if stage is finished to display transition
function checkStageCompletionButton() {
    const stage = STAGES[gameState.currentStageIdx];
    let isFinished = false;

    if (stage.isDual) {
        isFinished = (gameState.maleCards.length === 0 && gameState.femaleCards.length === 0);
    } else {
        isFinished = (gameState.drawnCount >= gameState.currentCards.length);
    }

    if (isFinished) {
        document.getElementById('btn-next-action').classList.add('hidden');
        document.getElementById('btn-skip').classList.add('hidden');
        document.getElementById('btn-next-stage').classList.remove('hidden');
    } else {
        if (gameState.cardFlipped) {
            document.getElementById('btn-next-action').classList.remove('hidden');
        }
    }
}

// Proceed to the next stage or game over
function handleNextStage() {
    stopTimer();
    const nextIdx = gameState.currentStageIdx + 1;

    if (nextIdx < STAGES.length) {
        startStage(nextIdx);
    } else {
        // Play final climax sound!
        sounds.playDone();
        showScreen('screen-game-over');
    }
}

// Restart entire game
function restartGame() {
    gameState.currentStageIdx = 0;
    gameState.currentActor = Math.random() > 0.5 ? "גבר" : "אישה";
    startStage(0);
}

// --- TIMER SYSTEM ---
function startTimer(seconds) {
    stopTimer();

    gameState.timerTotalSeconds = seconds;
    gameState.timerSecondsLeft = seconds;
    gameState.timerIsPlaying = true;

    const progressCircle = document.getElementById('timer-progress');
    const timerText = document.getElementById('timer-text');
    const timerSection = document.getElementById('timer-section');

    timerSection.classList.remove('hidden');
    timerText.innerText = formatTime(seconds);
    document.getElementById('btn-timer-play').innerText = "⏸️";

    // Reset SVG Dash Offset (Circle starts fully filled)
    progressCircle.style.strokeDashoffset = '0';
    progressCircle.style.stroke = 'var(--primary)';

    gameState.timerInterval = setInterval(() => {
        if (!gameState.timerIsPlaying) return;

        gameState.timerSecondsLeft--;
        timerText.innerText = formatTime(gameState.timerSecondsLeft);
        sounds.playTick();

        // Update Circular Progress Fill
        const ratio = gameState.timerSecondsLeft / gameState.timerTotalSeconds;
        const offset = 283 * (1 - ratio);
        progressCircle.style.strokeDashoffset = offset;

        // Color transition warning
        if (ratio < 0.2) {
            progressCircle.style.stroke = '#ff3333'; // Deep red
        } else if (ratio < 0.5) {
            progressCircle.style.stroke = '#ffae42'; // Orange
        }

        // Time Up
        if (gameState.timerSecondsLeft <= 0) {
            stopTimer();
            sounds.playDone();

            // Add visual alarm animation
            timerSection.style.animation = 'buttonPulse 0.3s infinite alternate';
            timerText.innerText = "💥 סיום!";
            timerText.style.color = '#ff3333';

            setTimeout(() => {
                timerSection.style.animation = '';
                timerText.style.color = '';
            }, 3000);
        }
    }, 1000);
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
    gameState.timerIsPlaying = false;
}

function hideTimer() {
    stopTimer();
    document.getElementById('timer-section').classList.add('hidden');
}

// Toggle pause/play on active timer
function handleTimerPlayPause() {
    const playBtn = document.getElementById('btn-timer-play');
    if (gameState.timerIsPlaying) {
        gameState.timerIsPlaying = false;
        playBtn.innerText = "▶️";
    } else {
        if (gameState.timerSecondsLeft > 0) {
            gameState.timerIsPlaying = true;
            playBtn.innerText = "⏸️";
        }
    }
    sounds.playClick();
}

// Reset active timer to initial value
function handleTimerReset() {
    if (gameState.currentCardData && gameState.currentCardData.timer) {
        startTimer(gameState.currentCardData.timer);
    }
    sounds.playClick();
}

// --- SETUP EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    // Generate background particles
    createParticles();

    // Welcome Screen
    document.getElementById('btn-start').addEventListener('click', () => {
        sounds.init();
        startStage(0);
    });

    // Stage Intro Screen
    document.getElementById('btn-enter-stage').addEventListener('click', () => {
        enterStageGameplay();
    });

    // Normal Card Draw Click
    document.getElementById('main-card').addEventListener('click', handleStandardCardClick);

    // Dual deck click events (Stage 5)
    document.getElementById('male-card').addEventListener('click', () => handleDualPileClick('male'));
    document.getElementById('female-card').addEventListener('click', () => handleDualPileClick('female'));

    // Action Footer Buttons
    document.getElementById('btn-skip').addEventListener('click', handleSkipCard);
    document.getElementById('btn-next-action').addEventListener('click', handleNextAction);
    document.getElementById('btn-next-stage').addEventListener('click', handleNextStage);

    // Timer Control Buttons
    document.getElementById('btn-timer-play').addEventListener('click', handleTimerPlayPause);
    document.getElementById('btn-timer-reset').addEventListener('click', handleTimerReset);

    // Game Over Restart
    document.getElementById('btn-restart').addEventListener('click', restartGame);
});
