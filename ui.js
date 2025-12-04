

let currentCharacter = 0;

function updateCharacter() {
    const char = characters[currentCharacter];
    document.getElementById('charName').textContent = char.name;
    document.getElementById('charStatus').textContent = char.status;
    document.querySelector('.character-avatar').textContent = char.emoji;
}

function toggleCharacter() {
    currentCharacter = (currentCharacter + 1) % characters.length;
    updateCharacter();
    
    const char = characters[currentCharacter];
    addMessage('system', `🎭 ${char.name} a pris les commandes ! Attention, c'est encore plus bizarre maintenant.`);
}

function addMessage(sender, text) {
    const chatContainer = document.getElementById('chatContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;
    
    messageDiv.appendChild(bubble);
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTyping() {
    const chatContainer = document.getElementById('chatContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.id = 'typingIndicator';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    
    messageDiv.appendChild(bubble);
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTyping() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function updateSuggestions() {
    const container = document.getElementById('suggestions');
    container.innerHTML = '';
    
    const shuffled = suggestions.sort(() => Math.random() - 0.5).slice(0, 3);
    
    shuffled.forEach(suggestion => {
        const btn = document.createElement('button');
        btn.className = 'suggestion-btn';
        btn.textContent = suggestion;
        btn.onclick = () => {
            document.getElementById('userInput').value = suggestion;
            sendMessage();
        };
        container.appendChild(btn);
    });
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
    updateCharacter();
    updateSuggestions();
    
    // Suggestions aléatoires toutes les 30 secondes
    setInterval(updateSuggestions, 30000);
    
    // Touche Entrée pour envoyer
    document.getElementById('userInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});


