const SECRET_PASSWORD = 'battiiiii';
const AUTH_KEY = 'navindi_unlocked';

function unlockSite() {
  sessionStorage.setItem(AUTH_KEY, 'true');
  document.getElementById('passwordGate').classList.add('hidden');
  document.getElementById('mainContent').classList.remove('hidden');
}

function initAuth() {
  const gate = document.getElementById('passwordGate');
  const content = document.getElementById('mainContent');
  const error = document.getElementById('passwordError');
  const roseContainer = document.getElementById('roseContainer');
  const passwordInputSection = document.getElementById('passwordInputSection');
  const passwordForm = document.getElementById('passwordForm');
  const passwordInput = document.getElementById('passwordInput');

  initCountdown({
    days: 'lock-days',
    hours: 'lock-hours',
    minutes: 'lock-minutes',
    seconds: 'lock-seconds',
    message: 'lock-countdownMessage',
  });

  const lockRoses = document.getElementById('lockRoses');
  const lockPetals = document.getElementById('lockPetals');
  createFloatingRoses(lockRoses);
  createRosePetals(lockPetals, 24);

  if (sessionStorage.getItem(AUTH_KEY) === 'true') {
    gate.classList.add('hidden');
    content.classList.remove('hidden');
    return;
  }

  const roses = document.querySelectorAll('.rose-flip');
  let flippedRoses = [];

  roses.forEach((rose, index) => {
    rose.addEventListener('click', () => {
      if (!rose.classList.contains('flipped')) {
        rose.classList.add('flipped');
        flippedRoses.push(rose.dataset.letter);

        // Check if all roses are flipped
        if (flippedRoses.length === roses.length) {
          // Show password input section
          passwordInputSection.classList.remove('hidden');
          passwordInput.focus();
        }
      }
    });
  });

  // Handle password form submission
  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (passwordInput.value.trim().toLowerCase() === SECRET_PASSWORD) {
      error.classList.add('hidden');
      unlockSite();
    } else {
      error.classList.remove('hidden');
      passwordInput.value = '';
      passwordInput.focus();
    }
  });
}

initAuth();
