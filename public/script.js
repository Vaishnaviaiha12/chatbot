const chatLog = document.getElementById('chatLog');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const saveProfile = document.getElementById('saveProfile');

let profile = { stage: 'initial', interests: [], skills: [], values: [] };

function appendMessage(text, from = 'bot') {
  const div = document.createElement('div');
  div.className = `message ${from === 'user' ? 'from-user' : 'from-bot'}`;
  div.textContent = text;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

saveProfile.addEventListener('click', () => {
  profile.interests = document.getElementById('interests').value.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  profile.skills = document.getElementById('skills').value.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  profile.values = document.getElementById('values').value.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  profile.stage = 'completed';

  appendMessage('Profile saved. Ask me: suggest roles / resources / skills to learn.', 'bot');
});

async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  appendMessage(msg, 'user');
  userInput.value = '';

  try {
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg, profile })
    });

    if (!resp.ok) {
      appendMessage('Server error: ' + resp.statusText);
      return;
    }

    const data = await resp.json();
    appendMessage(data.reply || 'Sorry, something went wrong.');
  } catch (err) {
    appendMessage('Network or server error: ' + err.message);
  }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    sendMessage();
  }
});

appendMessage('Welcome! Enter your profile, then ask for career suggestions.', 'bot');
