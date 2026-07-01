const NAVINDI_BIRTHDAY = { month: 6, day: 21, year: 2004 };

function initCountdown(ids) {
  const els = {
    days: document.getElementById(ids.days),
    hours: document.getElementById(ids.hours),
    minutes: document.getElementById(ids.minutes),
    seconds: document.getElementById(ids.seconds),
    message: ids.message ? document.getElementById(ids.message) : null,
    age: ids.age ? document.getElementById(ids.age) : null,
  };

  if (!els.days) return null;

  function tick() {
    const now = new Date();
    let nextBirthday = new Date(now.getFullYear(), NAVINDI_BIRTHDAY.month, NAVINDI_BIRTHDAY.day);

    if (now > nextBirthday) {
      nextBirthday = new Date(now.getFullYear() + 1, NAVINDI_BIRTHDAY.month, NAVINDI_BIRTHDAY.day);
    }

    const isToday =
      now.getMonth() === NAVINDI_BIRTHDAY.month &&
      now.getDate() === NAVINDI_BIRTHDAY.day;

    const diff = nextBirthday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    els.days.textContent = isToday ? '🎂' : days;
    els.hours.textContent = isToday ? '!' : hours;
    els.minutes.textContent = isToday ? '♥' : minutes;
    els.seconds.textContent = isToday ? '♥' : seconds;

    if (els.message) {
      if (isToday) {
        els.message.textContent = '🎉 Happy Birthday, Navindi! Today is YOUR day! 🎉';
      } else if (days === 0) {
        els.message.textContent = 'Her birthday is tomorrow — get ready to celebrate!';
      } else if (days <= 7) {
        els.message.textContent = `Only ${days} days until Navindi's birthday!`;
      } else {
        els.message.textContent = 'Every second brings us closer to celebrating you...';
      }
    }

    if (els.age) {
      els.age.textContent = nextBirthday.getFullYear() - NAVINDI_BIRTHDAY.year;
    }
  }

  tick();
  return setInterval(tick, 1000);
}

function createFloatingRoses(container) {
  if (!container) return;

  const roses = ['🌹', '🌷', '🏵️', '💐'];
  for (let i = 0; i < 16; i++) {
    const rose = document.createElement('span');
    rose.className = 'floating-rose';
    rose.textContent = roses[i % roses.length];
    rose.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: ${1 + Math.random() * 1.5}rem;
      opacity: ${0.12 + Math.random() * 0.18};
      animation-duration: ${8 + Math.random() * 8}s;
      animation-delay: ${Math.random() * 6}s;
    `;
    container.appendChild(rose);
  }
}

function createRosePetals(container, count = 20) {
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.className = 'rose-petal';
    petal.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${6 + Math.random() * 8}s;
      animation-delay: ${Math.random() * 10}s;
      width: ${15 + Math.random() * 15}px;
      height: ${15 + Math.random() * 15}px;
      opacity: ${0.3 + Math.random() * 0.4};
    `;
    container.appendChild(petal);
  }
}

function createFloatingHearts(container) {
  if (!container) return;

  const hearts = ['♥', '💕', '✨', '🌸'];
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('span');
    heart.textContent = hearts[i % hearts.length];
    heart.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: ${0.8 + Math.random() * 1.2}rem;
      opacity: ${0.08 + Math.random() * 0.12};
      animation: float ${6 + Math.random() * 6}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    container.appendChild(heart);
  }
}
