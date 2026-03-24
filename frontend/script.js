// DOM Elements
const authPage = document.getElementById('authPage');
const chatbotPage = document.getElementById('chatbotPage');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');
const logoutBtn = document.getElementById('logoutBtn');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const registerName = document.getElementById('registerName');
const registerEmail = document.getElementById('registerEmail');
const registerPassword = document.getElementById('registerPassword');
const registerConfirmPassword = document.getElementById('registerConfirmPassword');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');

const chatLog = document.getElementById('chatLog');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const saveProfile = document.getElementById('saveProfile');

let profile = { stage: 'initial', interests: [], skills: [], values: [] };
let currentUser = null;

// Initialize - Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
  const sessionUser = sessionStorage.getItem('currentUser');
  if (sessionUser) {
    currentUser = JSON.parse(sessionUser);
    showChatbotPage();
  }
});

// Auth Form Toggle
showRegister.addEventListener('click', (e) => {
  e.preventDefault();
  loginForm.classList.remove('active');
  registerForm.classList.add('active');
  loginError.textContent = '';
  loginError.classList.remove('show');
});

showLogin.addEventListener('click', (e) => {
  e.preventDefault();
  registerForm.classList.remove('active');
  loginForm.classList.add('active');
  registerError.textContent = '';
  registerError.classList.remove('show');
});

// Login Handler
loginBtn.addEventListener('click', async () => {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  if (!email || !password) {
    loginError.textContent = 'Email and password are required';
    loginError.classList.add('show');
    return;
  }

  // Mock login - always succeeds
  currentUser = { id: '1', name: 'Demo User', email: email };
  sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
  showChatbotPage();
});

// Register Handler
registerBtn.addEventListener('click', async () => {
  const name = registerName.value.trim();
  const email = registerEmail.value.trim();
  const password = registerPassword.value.trim();
  const confirmPassword = registerConfirmPassword.value.trim();

  if (!name || !email || !password || !confirmPassword) {
    registerError.textContent = 'All fields are required';
    registerError.classList.add('show');
    return;
  }

  if (password !== confirmPassword) {
    registerError.textContent = 'Passwords do not match';
    registerError.classList.add('show');
    return;
  }

  if (password.length < 6) {
    registerError.textContent = 'Password must be at least 6 characters';
    registerError.classList.add('show');
    return;
  }

  // Mock registration - always succeeds
  currentUser = { id: '1', name: name, email: email };
  sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
  showChatbotPage();
});

// Logout Handler
logoutBtn.addEventListener('click', () => {
  currentUser = null;
  sessionStorage.removeItem('currentUser');
  profile = { stage: 'initial', interests: [], skills: [], values: [] };
  loginEmail.value = '';
  loginPassword.value = '';
  registerName.value = '';
  registerEmail.value = '';
  registerPassword.value = '';
  registerConfirmPassword.value = '';
  chatLog.innerHTML = '';
  loginError.classList.remove('show');
  registerError.classList.remove('show');
  showAuthPage();
});

// Show Auth Page
function showAuthPage() {
  authPage.style.display = 'block';
  chatbotPage.style.display = 'none';
  loginForm.classList.add('active');
  registerForm.classList.remove('active');
}

// Show Chatbot Page
function showChatbotPage() {
  authPage.style.display = 'none';
  chatbotPage.style.display = 'block';
  appendMessage('Welcome ' + currentUser.name + '! Enter your profile, then ask for career suggestions.', 'bot');
}

// Chat Functions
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

  // Mock chat responses
  const text = msg.toLowerCase();
  let reply = '';

  if (profile.stage !== 'completed') {
    reply = 'Please complete your profile first by entering interests, skills and values, then clicking Save Profile.';
  } else if (text.includes('suggest') || text.includes('career') || text.includes('path') || text.includes('role')) {
    // Mock career suggestions
    const suggestions = [
      'Software Developer - Great for problem-solving and creativity',
      'Data Scientist - Perfect for analytical minds with math skills',
      'UX Designer - Ideal for creative people who love user experience',
      'Project Manager - Good for organized leaders',
      'Marketing Specialist - Excellent for communicative and strategic thinkers'
    ];
    const randomSuggestions = suggestions.sort(() => 0.5 - Math.random()).slice(0, 3);
    reply = `Based on your profile, here are some career suggestions:\n${randomSuggestions.map((s, i) => `${i+1}. ${s}`).join('\n')}`;
  } else if (text.includes('resource') || text.includes('learn') || text.includes('course') || text.includes('study')) {
    // Mock learning resources
    reply = `Here are some learning resources:\n1. Coursera - Online courses from top universities\n2. Udemy - Affordable skill development courses\n3. freeCodeCamp - Free coding bootcamp\n4. LinkedIn Learning - Professional development\n5. Khan Academy - Free educational content`;
  } else {
    // Generic response
    reply = `I understand you're asking about "${msg}". Based on your profile, I recommend exploring technology careers. Try asking for "career suggestions" or "learning resources"!`;
  }

  // Simulate typing delay
  setTimeout(() => {
    appendMessage(reply, 'bot');
  }, 500);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    sendMessage();
  }
});
