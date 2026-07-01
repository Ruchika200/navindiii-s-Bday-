function initCover() {
  const coverPage = document.getElementById('coverPage');
  const bigFallingRoses = document.getElementById('bigFallingRoses');
  
  // Create big falling roses
  createBigFallingRoses(bigFallingRoses, 30);
  
  // Click handler to open countdown page
  coverPage.addEventListener('click', () => {
    window.location.href = 'main.html';
  });
}

function createBigFallingRoses(container, count) {
  for (let i = 0; i < count; i++) {
    const rose = document.createElement('div');
    rose.className = 'big-falling-rose';
    rose.innerHTML = '🌹';
    rose.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -100px;
      font-size: ${4 + Math.random() * 4}rem;
      animation: bigFall ${8 + Math.random() * 10}s linear infinite;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${0.6 + Math.random() * 0.4};
    `;
    container.appendChild(rose);
  }
}

initCover();
