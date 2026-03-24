document.addEventListener('DOMContentLoaded', initEffects);

function initEffects() {
  initRandomGlitch();
  initScanLines();
  initParallax();
}

function initRandomGlitch() {
  const glitchElements = document.querySelectorAll('.glitch, .glitch-text');

  function triggerGlitch() {
    glitchElements.forEach(el => {
      if (Math.random() > 0.7) {
        el.style.animation = 'none';
        void el.offsetWidth; 
        el.style.animation = '';
      }
    });
  }

  function scheduleGlitch() {
    const delay = 5000 + Math.random() * 10000;
    setTimeout(() => {
      triggerGlitch();
      scheduleGlitch();
    }, delay);
  }

  scheduleGlitch();
}

function initScanLines() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

}
function initParallax() {
  const parallaxElements = document.querySelectorAll('.silhouette, .face-glitch');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach(el => {
      const rate = 0.3;
      el.style.transform = `translateY(${scrolled * rate}px)`;
    });
  });
}

function triggerSignalInterrupt(callback) {
  const interrupt = document.getElementById('signalInterrupt');
  if (!interrupt) {
    if (callback) callback();
    return;
  }

  interrupt.classList.remove('hidden');

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      interrupt.style.opacity = Math.random();
      interrupt.style.background = Math.random() > 0.5 ? '#000' : '#111';
    }, i * 50);
  }

  setTimeout(() => {
    interrupt.classList.add('hidden');
    interrupt.style.opacity = '';
    interrupt.style.background = '';
    if (callback) callback();
  }, 300);
}

function corruptText(element, duration = 1000) {
  if (!element) return;

  const original = element.textContent;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  const startTime = Date.now();

  function corrupt() {
    const elapsed = Date.now() - startTime;
    const progress = elapsed / duration;

    if (progress >= 1) {
      element.textContent = original;
      return;
    }

    let newText = '';
    for (let i = 0; i < original.length; i++) {
      if (Math.random() > progress) {
        newText += chars[Math.floor(Math.random() * chars.length)];
      } else {
        newText += original[i];
      }
    }

    element.textContent = newText;
    requestAnimationFrame(corrupt);
  }

  corrupt();
}

function createMatrixRain(container) {
  if (!container) return;

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const columns = Math.floor(container.offsetWidth / 20);

  function createDrop() {
    const drop = document.createElement('span');
    drop.className = 'matrix-drop';
    drop.textContent = chars[Math.floor(Math.random() * chars.length)];
    drop.style.cssText = `
      position: absolute;
      color: rgba(0, 255, 159, ${0.3 + Math.random() * 0.7});
      font-size: ${10 + Math.random() * 6}px;
      left: ${Math.random() * 100}%;
      top: -20px;
      animation: matrixFall ${2 + Math.random() * 3}s linear forwards;
    `;

    container.appendChild(drop);

    setTimeout(() => {
      drop.remove();
    }, 5000);
  }

  setInterval(createDrop, 100);
}

function createBinaryStream(container) {
  if (!container) return;

  function addBinaryLine() {
    const line = document.createElement('div');
    let binary = '';

    for (let i = 0; i < 80; i++) {
      binary += Math.random() > 0.5 ? '1' : '0';
    }

    line.textContent = binary;
    line.style.opacity = 0.3 + Math.random() * 0.4;
    container.appendChild(line);

    while (container.children.length > 20) {
      container.removeChild(container.firstChild);
    }
  }

  setInterval(addBinaryLine, 200);
}

export {
  triggerSignalInterrupt,
  corruptText,
  createMatrixRain,
  createBinaryStream
};
window.triggerSignalInterrupt = triggerSignalInterrupt;
window.createBinaryStream = createBinaryStream;