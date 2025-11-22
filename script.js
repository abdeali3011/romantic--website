// ========================================
// GLOBAL VARIABLES & CONFIGURATION
// ========================================

const API_BASE = 'http://localhost:3000';
const PASSWORD = '32027'; // 🔧 CUSTOMIZATION: Change password here

// 🔧 CUSTOMIZATION: Add your 30 welcome messages here
const WELCOME_MESSAGES = [
    "Every moment with you is a treasure I hold close to my heart.",
    "Your smile brightens even the cloudiest of my days.",
    "In your eyes, I found my home.",
    "You are the reason I believe in magic.",
    "With you, every day feels like a beautiful adventure.",
    "Your love is the melody that plays in my heart.",
    "I fall in love with you more with each passing day.",
    "You are my today and all of my tomorrows.",
    "In a sea of people, my eyes will always search for you.",
    "You make my heart skip a beat every single time.",
    "Loving you is the best decision I ever made.",
    "You are my sunshine on a rainy day.",
    "Together with you is my favorite place to be.",
    "You complete me in ways I never knew I needed.",
    "Your laughter is my favorite sound in the world.",
    "I love you more than words could ever express.",
    "You are the dream I never want to wake up from.",
    "Every love story is beautiful, but ours is my favorite.",
    "You are my happily ever after.",
    "With you, I am home.",
    "You are the poetry I could never write but always feel.",
    "My love for you grows stronger with every heartbeat.",
    "You are the best thing that ever happened to me.",
    "I choose you, today and every day.",
    "You are my greatest adventure.",
    "Your love gives me wings to fly.",
    "You are the missing piece I've been searching for.",
    "Forever isn't long enough when I'm with you.",
    "You are my heart's most beautiful secret.",
    "I love you to the moon and back, and then some more."
];

// 🔧 CUSTOMIZATION: Card messages for the card game
const CARD_MESSAGES = [
    "You are my forever",
    "Every moment with you is precious",
    "You make my heart sing",
    "I'm so lucky to have you",
    "You are my greatest blessing",
    "Together we are unstoppable",
    "You complete me",
    "My love for you is infinite",
    "You are my everything"
];

// 🔧 CUSTOMIZATION: Personality texts for sun/moon
const PERSONALITY_TEXTS = {
    sun: "You are my sunshine - warm, bright, and full of energy. Your presence lights up my world and fills every moment with joy. Just like the sun, you bring life and warmth to everything you touch.",
    moon: "You are my moonlight - gentle, mysterious, and beautifully calm. Your presence soothes my soul and guides me through the darkness. Like the moon, you shine with a quiet strength that captivates my heart."
};

// 🔧 CUSTOMIZATION: Missing word answer for the game
const MISSING_LINE_ANSWER = "sunshine"; // Change this to your desired answer

let currentBirdCount = 2;

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    updateTimeBasedElements();
    setInterval(updateTimeBasedElements, 60000); // Update every minute
});

// ========================================
// TIME-BASED FUNCTIONALITY
// ========================================

function updateTimeBasedElements() {
    const now = new Date();
    const hour = now.getHours();
    const isNighttime = hour < 6 || hour >= 18;
    
    // Toggle sun/moon visibility
    const sun = document.getElementById('sun');
    const moon = document.getElementById('moon');
    const stars = document.getElementById('stars');
    
    if (sun && moon && stars) {
        if (isNighttime) {
            sun.style.display = 'none';
            moon.style.display = 'block';
            stars.style.display = 'block';
        } else {
            sun.style.display = 'block';
            moon.style.display = 'none';
            stars.style.display = 'none';
        }
    }
    
    // Add click handlers to sun/moon
    if (sun) sun.onclick = () => showPersonalityModal('sun');
    if (moon) moon.onclick = () => showPersonalityModal('moon');
}

function showPersonalityModal(type) {
    const modal = document.getElementById('personalityModal');
    const title = document.getElementById('personalityTitle');
    const text = document.getElementById('personalityText');
    
    if (type === 'sun') {
        title.textContent = '☀️ You Are My Sunshine ☀️';
        text.textContent = PERSONALITY_TEXTS.sun;
    } else {
        title.textContent = '🌙 You Are My Moonlight 🌙';
        text.textContent = PERSONALITY_TEXTS.moon;
    }
    
    showModal('personalityModal');
}

// ========================================
// PASSWORD & ENTRY LOGIC
// ========================================

function showPasswordModal() {
    showModal('passwordModal');
    document.getElementById('passwordInput').focus();
    
    // Allow Enter key to submit
    document.getElementById('passwordInput').onkeypress = (e) => {
        if (e.key === 'Enter') checkPassword();
    };
}

function checkPassword() {
    const input = document.getElementById('passwordInput');
    const error = document.getElementById('passwordError');
    const modal = document.getElementById('passwordModal');
    
    if (input.value === PASSWORD) {
        closeModal('passwordModal');
        enterSite();
    } else {
        error.textContent = '❌ Incorrect password. Try again!';
        modal.querySelector('.modal-content').classList.add('shake');
        setTimeout(() => {
            modal.querySelector('.modal-content').classList.remove('shake');
        }, 500);
        input.value = '';
        input.focus();
    }
}

function enterSite() {
    // Transition from landing to outdoor scene
    const landing = document.getElementById('landingPage');
    const outdoor = document.getElementById('outdoorScene');
    
    landing.classList.remove('active');
    setTimeout(() => {
        outdoor.classList.add('active');
        checkSpecialDate();
    }, 800);
}

function checkSpecialDate() {
    const now = new Date();
    const month = now.getMonth(); // 0-indexed
    const day = now.getDate();
    
    // Check if it's January 22 (month 0 = January)
    if (month === 0 && day === 22) {
        showBirthdayModal();
    } else {
        showRandomWelcomeMessage();
    }
}

function showBirthdayModal() {
    showModal('birthdayModal');
}

function showRandomWelcomeMessage() {
    const modal = document.getElementById('welcomeMessageModal');
    const title = document.getElementById('welcomeMessageTitle');
    const text = document.getElementById('welcomeMessageText');
    
    const randomMessage = WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)];
    
    title.textContent = '💝 A Message For You 💝';
    text.textContent = randomMessage;
    
    showModal('welcomeMessageModal');
}

// ========================================
// MODAL MANAGEMENT
// ========================================

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Close modal when clicking outside
window.onclick = (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        setTimeout(() => {
            event.target.style.display = 'none';
        }, 300);
    }
};

// ========================================
// SCENE TRANSITIONS
// ========================================

function goToIndoorScene() {
    const outdoor = document.getElementById('outdoorScene');
    const indoor = document.getElementById('indoorScene');
    
    outdoor.style.transform = 'scale(1.5)';
    outdoor.style.opacity = '0';
    
    setTimeout(() => {
        outdoor.classList.remove('active');
        outdoor.style.transform = 'scale(1)';
        outdoor.style.opacity = '1';
        indoor.classList.add('active');
    }, 800);
}

function goToOutdoorScene() {
    const outdoor = document.getElementById('outdoorScene');
    const indoor = document.getElementById('indoorScene');
    
    indoor.style.opacity = '0';
    
    setTimeout(() => {
        indoor.classList.remove('active');
        indoor.style.opacity = '1';
        outdoor.classList.add('active');
    }, 800);
}

// ========================================
// TIMELINE FEATURE
// ========================================

async function showTimelineModal() {
    showModal('timelineModal');
    await loadTimeline();
}

async function loadTimeline() {
    try {
        const response = await fetch(`${API_BASE}/timeline`);
        const timeline = await response.json();
        
        const container = document.getElementById('timelineContent');
        container.innerHTML = '';
        
        if (timeline.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999;">No timeline entries yet. Add your first milestone!</p>';
            return;
        }
        
        timeline.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        timeline.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'timeline-entry';
            div.innerHTML = `
                <div class="date">${formatDate(entry.date)}</div>
                <h3>${entry.title}</h3>
                <p>${entry.description}</p>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading timeline:', error);
    }
}

async function addTimelineEntry() {
    const date = document.getElementById('timelineDate').value;
    const title = document.getElementById('timelineTitle').value;
    const description = document.getElementById('timelineDescription').value;
    
    if (!date || !title || !description) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/timeline`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, title, description })
        });
        
        document.getElementById('timelineDate').value = '';
        document.getElementById('timelineTitle').value = '';
        document.getElementById('timelineDescription').value = '';
        
        await loadTimeline();
    } catch (error) {
        console.error('Error adding timeline entry:', error);
    }
}

// ========================================
// MEMORY GALLERY
// ========================================

async function showMemoryModal() {
    showModal('memoryModal');
    await loadMemories();
}

async function loadMemories() {
    try {
        const response = await fetch(`${API_BASE}/memories`);
        const memories = await response.json();
        
        const container = document.getElementById('memoryContent');
        container.innerHTML = '';
        
        if (memories.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999;">No memories yet. Create your first one!</p>';
            return;
        }
        
        memories.forEach(memory => {
            const div = document.createElement('div');
            div.className = 'memory-card';
            div.innerHTML = `
                <h3>${memory.title}</h3>
                <div class="date">${formatDate(memory.date)}</div>
                <p>${memory.description}</p>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading memories:', error);
    }
}

async function addMemory() {
    const title = document.getElementById('memoryTitle').value;
    const description = document.getElementById('memoryDescription').value;
    const date = document.getElementById('memoryDate').value;
    
    if (!title || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/memories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, description, date: date || new Date().toISOString() })
        });
        
        document.getElementById('memoryTitle').value = '';
        document.getElementById('memoryDescription').value = '';
        document.getElementById('memoryDate').value = '';
        
        await loadMemories();
    } catch (error) {
        console.error('Error adding memory:', error);
    }
}

// ========================================
// DREAM BOARD
// ========================================

async function showDreamModal() {
    showModal('dreamModal');
    await loadDreams();
}

async function loadDreams() {
    try {
        const response = await fetch(`${API_BASE}/dreams`);
        const dreams = await response.json();
        
        const container = document.getElementById('dreamContent');
        container.innerHTML = '';
        
        if (dreams.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999;">No dreams yet. Share your first dream!</p>';
            return;
        }
        
        dreams.forEach(dream => {
            const div = document.createElement('div');
            div.className = 'dream-item';
            div.innerHTML = `
                <p>${dream.text}</p>
                <div class="date">${formatDate(dream.date)}</div>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading dreams:', error);
    }
}

async function addDream() {
    const text = document.getElementById('dreamText').value;
    
    if (!text) {
        alert('Please write your dream');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/dreams`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        
        document.getElementById('dreamText').value = '';
        await loadDreams();
    } catch (error) {
        console.error('Error adding dream:', error);
    }
}

// ========================================
// LETTERS & POEMS
// ========================================

async function showLettersModal() {
    showModal('lettersModal');
    await loadLetters();
}

async function loadLetters() {
    try {
        const response = await fetch(`${API_BASE}/letters`);
        const letters = await response.json();
        
        const container = document.getElementById('lettersContent');
        container.innerHTML = '';
        
        if (letters.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999;">No letters yet. Write your first letter!</p>';
            return;
        }
        
        letters.forEach(letter => {
            const div = document.createElement('div');
            div.className = 'letter-item';
            div.innerHTML = `
                <h3>${letter.title}</h3>
                <p>${letter.content}</p>
                <div class="date">${formatDate(letter.date)}</div>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading letters:', error);
    }
}

async function addLetter() {
    const title = document.getElementById('letterTitle').value;
    const content = document.getElementById('letterContent').value;
    
    if (!title || !content) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/letters`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content })
        });
        
        document.getElementById('letterTitle').value = '';
        document.getElementById('letterContent').value = '';
        
        await loadLetters();
    } catch (error) {
        console.error('Error adding letter:', error);
    }
}

// ========================================
// BIRD COUNT FEATURE
// ========================================

async function showBirdCountModal() {
    showModal('birdCountModal');
    await loadBirdCount();
}

async function loadBirdCount() {
    try {
        const response = await fetch(`${API_BASE}/bird-count`);
        const data = await response.json();
        currentBirdCount = data.count;
        document.getElementById('birdCountNumber').textContent = currentBirdCount;
    } catch (error) {
        console.error('Error loading bird count:', error);
    }
}

async function incrementBirdCount() {
    try {
        const response = await fetch(`${API_BASE}/bird-count/increment`, {
            method: 'POST'
        });
        const data = await response.json();
        currentBirdCount = data.count;
        document.getElementById('birdCountNumber').textContent = currentBirdCount;
        
        // Add visual feedback
        const numberElement = document.getElementById('birdCountNumber');
        numberElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            numberElement.style.transform = 'scale(1)';
        }, 300);
    } catch (error) {
        console.error('Error incrementing bird count:', error);
    }
}

// ========================================
// SHUFFLE GAME
// ========================================

let shuffleGameState = {
    cupPositions: [0, 1, 2],
    hiddenPosition: -1 // -1 means hidden in heart
};

function showShuffleGame() {
    showModal('shuffleGameModal');
    resetShuffleGame();
}

function resetShuffleGame() {
    shuffleGameState.cupPositions = [0, 1, 2];
    shuffleGameState.hiddenPosition = -1;
    document.getElementById('shuffleResult').textContent = '';
    document.getElementById('floatingHeart').classList.remove('revealed');
    document.getElementById('shuffleBtn').textContent = 'Start Game';
    document.getElementById('shuffleBtn').disabled = false;
}

function startShuffle() {
    document.getElementById('shuffleBtn').disabled = true;
    document.getElementById('shuffleResult').textContent = 'Watch the cups shuffle...';
    
    // Simulate shuffling animation
    let shuffles = 0;
    const maxShuffles = 5;
    
    const shuffleInterval = setInterval(() => {
        shuffleGameState.cupPositions.sort(() => Math.random() - 0.5);
        shuffles++;
        
        if (shuffles >= maxShuffles) {
            clearInterval(shuffleInterval);
            document.getElementById('shuffleResult').textContent = 'Now pick a cup!';
        }
    }, 500);
}

function selectCup(cupIndex) {
    if (document.getElementById('shuffleBtn').disabled === false) {
        alert('Please start the game first!');
        return;
    }
    
    // Reveal the twist - object is in the floating heart
    document.getElementById('floatingHeart').classList.add('revealed');
    document.getElementById('shuffleResult').innerHTML = `
        <span style="color:#ff9ecd;">✨ Surprise! ✨</span><br>
        The object was never under the cups - it was always in my heart, just like you! ❤️
    `;
    
    setTimeout(() => {
        resetShuffleGame();
    }, 4000);
}

// ========================================
// CARD GAME
// ========================================

function showCardGame() {
    showModal('cardGameModal');
    initializeCards();
}

function initializeCards() {
    const cardGrid = document.getElementById('cardGrid');
    cardGrid.innerHTML = '';
    
    CARD_MESSAGES.forEach((message, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">❤️</div>
                <div class="card-back">${message}</div>
            </div>
        `;
        card.onclick = () => flipCard(card);
        cardGrid.appendChild(card);
    });
}

function flipCard(card) {
    card.classList.toggle('flipped');
}

function resetCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => card.classList.remove('flipped'));
}

// ========================================
// MISSING LINE GAME
// ========================================

function showMissingLineGame() {
    showModal('missingLineModal');
    document.getElementById('missingWord').value = '';
    document.getElementById('missingLineResult').textContent = '';
}

function checkMissingLine() {
    const input = document.getElementById('missingWord').value.trim().toLowerCase();
    const result = document.getElementById('missingLineResult');
    
    if (input === MISSING_LINE_ANSWER.toLowerCase()) {
        result.innerHTML = '<span style="color:#4CAF50;">✓ Perfect! You know me so well! 💕</span>';
    } else {
        result.innerHTML = `<span style="color:#ff9ecd;">💝 Every word you choose is beautiful, but the word I was thinking of is "${MISSING_LINE_ANSWER}"</span>`;
    }
}

// ========================================
// WARM FEATURE
// ========================================

async function showWarmFeature() {
    showModal('warmFeatureModal');
    await loadWarmMessages();
}

async function loadWarmMessages() {
    try {
        const response = await fetch(`${API_BASE}/warm-messages`);
        const messages = await response.json();
        
        const container = document.getElementById('warmMessagesDisplay');
        container.innerHTML = '';
        
        if (messages.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999; margin-top:1rem;">No warm messages yet.</p>';
            return;
        }
        
        messages.forEach(message => {
            const div = document.createElement('div');
            div.className = 'warm-message-item';
            div.innerHTML = `
                <p>${message.text}</p>
                <div class="date">${formatDate(message.date)}</div>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading warm messages:', error);
    }
}

async function addWarmMessage() {
    const text = document.getElementById('warmMessageInput').value;
    
    if (!text) {
        alert('Please write a warm message');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/warm-messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        
        document.getElementById('warmMessageInput').value = '';
        await loadWarmMessages();
    } catch (error) {
        console.error('Error adding warm message:', error);
    }
}

// ========================================
// WINDOW FEATURE
// ========================================

async function showWindowFeature() {
    showModal('windowFeatureModal');
    await loadWindowMessages();
}

async function loadWindowMessages() {
    try {
        const response = await fetch(`${API_BASE}/window-messages`);
        const messages = await response.json();
        
        const container = document.getElementById('windowMessagesDisplay');
        container.innerHTML = '';
        
        if (messages.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#fff; opacity:0.7; margin-top:1rem;">No window messages yet.</p>';
            return;
        }
        
        messages.forEach(message => {
            const div = document.createElement('div');
            div.className = 'window-message-item';
            div.innerHTML = `
                <p>${message.text}</p>
                <div class="date">${formatDate(message.date)}</div>
            `;
            container.appendChild(div);
        });
    } catch (error) {
        console.error('Error loading window messages:', error);
    }
}

async function addWindowMessage() {
    const text = document.getElementById('windowMessageInput').value;
    
    if (!text) {
        alert('Please write a window message');
        return;
    }
    
    try {
        await fetch(`${API_BASE}/window-messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        
        document.getElementById('windowMessageInput').value = '';
        await loadWindowMessages();
    } catch (error) {
        console.error('Error adding window message:', error);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}