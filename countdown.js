initCountdown({
  days: 'days',
  hours: 'hours',
  minutes: 'minutes',
  seconds: 'seconds',
  message: 'countdownMessage',
  age: 'turningAge',
});

const heartsContainer = document.querySelector('.floating-hearts');
const rosesContainer = document.getElementById('pageRoses');
const petalsContainer = document.getElementById('pagePetals');

createFloatingHearts(heartsContainer);
createFloatingRoses(rosesContainer);
createRosePetals(petalsContainer, 18);
