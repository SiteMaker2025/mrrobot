document.addEventListener('DOMContentLoaded', initMindPage);

function initMindPage() {
  initPerceptionLayers();
  initIdentityMonitor();
  initGlitchEffects();
}

function initPerceptionLayers() {
  const layers = document.querySelectorAll('.layer');
  if (!layers.length) return;

  let activeLayer = 0;

  layers.forEach((layer, index) => {
    layer.addEventListener('click', () => {
      layers.forEach(l => l.style.zIndex = '1');
      layer.style.zIndex = '10';
      activeLayer = index;

      triggerMicroGlitch();
    });
  });

  document.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

    layers.forEach((layer, index) => {
      const depth = (index + 1) * 10;
      const x = xRatio * depth;
      const y = yRatio * depth;

      if (!layer.matches(':hover')) {
        layer.style.transform = `translateZ(${-index * 50}px) translateX(${index * 30 + x}px) translateY(${y}px)`;
      }
    });
  });
}

function initIdentityMonitor() {
  const identityItems = document.querySelectorAll('.identity-item');
  if (!identityItems.length) return;

  function updatePercentages() {
    identityItems.forEach(item => {
      const bar = item.querySelector('.bar-fill');
      const percent = item.querySelector('.identity-percent');

      if (!bar || !percent) return;

      const currentWidth = parseFloat(bar.style.width) || 50;
      const change = (Math.random() - 0.5) * 10;
      const newWidth = Math.max(5, Math.min(95, currentWidth + change));

      bar.style.width = newWidth + '%';
      percent.textContent = Math.round(newWidth) + '%';
    });

    normalizePercentages();
  }

  function normalizePercentages() {
    const bars = document.querySelectorAll('.identity-item .bar-fill');
    const percents = document.querySelectorAll('.identity-item .identity-percent');

    let total = 0;
    bars.forEach(bar => {
      total += parseFloat(bar.style.width) || 0;
    });

    if (total > 0) {
      bars.forEach((bar, i) => {
        const current = parseFloat(bar.style.width) || 0;
        const normalized = (current / total) * 100;
        bar.style.width = normalized + '%';
        if (percents[i]) {
          percents[i].textContent = Math.round(normalized) + '%';
        }
      });
    }
  }

  setInterval(updatePercentages, 5000);

  identityItems.forEach(item => {
    item.addEventListener('click', () => {
      const identity = item.dataset.identity;

      identityItems.forEach(i => i.style.borderColor = 'transparent');
      item.style.borderColor = 'var(--accent-primary)';

      const threat = document.querySelector('.readout-value.error');
      if (threat) {
        if (identity === 'elliot') {
          threat.textContent = 'SELF';
        } else if (identity === 'robot') {
          threat.textContent = 'EXTERNAL';
        } else {
          threat.textContent = 'UNKNOWN';
        }
      }

      triggerMicroGlitch();
    });
  });
}
function initGlitchEffects() {
  const glitchOverlay = document.getElementById('mindGlitch');
  if (!glitchOverlay) return;

  function randomGlitch() {
    if (Math.random() > 0.95) {
      triggerMicroGlitch();
    }

    setTimeout(randomGlitch, 2000 + Math.random() * 5000);
  }

  randomGlitch();
}

function triggerMicroGlitch() {
  const glitchOverlay = document.getElementById('mindGlitch');
  if (!glitchOverlay) return;

  glitchOverlay.innerHTML = '';

  const numBars = 3 + Math.floor(Math.random() * 5);

  for (let i = 0; i < numBars; i++) {
    const bar = document.createElement('div');
    bar.style.cssText = `
      position: absolute;
      left: 0;
      width: 100%;
      height: ${2 + Math.random() * 20}px;
      top: ${Math.random() * 100}%;
      background: rgba(0, 255, 159, ${0.1 + Math.random() * 0.3});
      transform: translateX(${(Math.random() - 0.5) * 20}px);
    `;
    glitchOverlay.appendChild(bar);
  }

  setTimeout(() => {
    glitchOverlay.innerHTML = '';
  }, 100);
}

function createLayerLag() {
  const layers = document.querySelectorAll('.layer');

  layers.forEach((layer, index) => {
    const delay = index * 50;

    document.addEventListener('scroll', () => {
      setTimeout(() => {
      }, delay);
    });
  });
}

function showMemoryFragment() {
  const fragments = [
    "I don't remember doing this.",
    "Was it real?",
    "Time is missing.",
    "Who wrote this code?",
    "The window was open.",
    "Someone else was here."
  ];

  const fragment = document.createElement('div');
  fragment.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: rgba(255, 170, 0, 0.8);
    font-size: 14px;
    letter-spacing: 4px;
    z-index: 1000;
    pointer-events: none;
    animation: fadeInOut 2s ease forwards;
  `;
  fragment.textContent = fragments[Math.floor(Math.random() * fragments.length)];

  document.body.appendChild(fragment);

  setTimeout(() => {
    fragment.remove();
  }, 2000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    80% { opacity: 1; }
    100% { opacity: 0; transform: translate(-50%, -50%) scale(1.1); }
  }
`;
document.head.appendChild(style);

setInterval(() => {
  if (Math.random() > 0.9) {
    showMemoryFragment();
  }
}, 15000);

export { initMindPage };
