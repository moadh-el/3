const API_URL = 'https://api.mistral.ai/v1/chat/completions'; // Grok API (gratuit avec clé)
const API_KEY = 'Wi4oQw6B0peIrjBc2gGLEqH2CJV5WGt8'; // Remplacez par votre clé (ex: x.ai ou openrouter.ai)

// Gardez les données existantes
function generateResponse(userMessage) {
  const char = characters[currentCharacter];
  
  if (Math.random() < 0.7) { // 70% API IA
    return fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'grok-beta', // ou 'gpt-3.5-turbo'
        messages: [{
          role: 'user',
          content: `Réponds comme ${char.name} (${char.style}). Question: ${userMessage}. Rends ça absurde, court, et "bruti".`
        }],
        max_tokens: 80
      })
    })
    .then(res => res.json())
    .then(data => data.choices[0].message.content)
    .catch(() => {
      // Fallback local si API down
      const baseResponse = responses[Math.floor(Math.random() * responses.length)];
      return Math.random() > 0.5 ? char.style + ' ... ' + baseResponse : baseResponse;
    });
  } else {
    // 30% réponses locales absurdes
    const baseResponse = responses[Math.floor(Math.random() * responses.length)];
    return Math.random() > 0.5 ? char.style + ' ... ' + baseResponse : baseResponse;
  }
}

function sendMessage() {
  const input = document.getElementById('userInput');
  const message = input.value.trim();
  if (message === '') return;

  addMessage('user', message);
  input.value = '';
  input.focus();

  showTyping();
  const responsePromise = generateResponse(message);
  
  responsePromise.then(response => {
    removeTyping();
    addMessage('bot', response);
  }).catch(() => {
    removeTyping();
    addMessage('bot', 'Erreur IA... Je redeviens bruti !');
  });
}
