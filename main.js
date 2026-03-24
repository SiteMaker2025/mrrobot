document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');

  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
      initPage();
    }, 2500);
  } else {
    initPage();
  }
});

function initPage() {
  initTypewriter();
  initNetworkCanvas();
  initAccessText();
  initTimestamp();
  initSmoothScroll();
  initWindowAnimations();
}

function initTypewriter() {
  const heroSubtitle = document.getElementById('heroSubtitle');
  if (!heroSubtitle) return;

  const phrases = [
    'control is an illusion',
    'we are fsociety',
    'hello friend',
    'our democracy has been hacked',
    'they are listening',
    'trust no one'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function typeWriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isPaused) {
      setTimeout(typeWriter, 100);
      return;
    }

    if (!isDeleting) {
      heroSubtitle.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
        }, 2000);
      }
    } else {
      heroSubtitle.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    const speed = isDeleting ? 50 : 100;
    setTimeout(typeWriter, speed);
  }

  setTimeout(typeWriter, 500);
}

function initNetworkCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let nodes = [];
  let animationFrame;
  let mouseX = 0;
  let mouseY = 0;

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    initNodes();
  }

  function initNodes() {
    nodes = [];
    const nodeCount = Math.floor((canvas.width * canvas.height) / 15000);

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2
      });
    }

    const nodeCountEl = document.getElementById('nodeCount');
    if (nodeCountEl) {
      nodeCountEl.textContent = `${nodeCount} active`;
    }
  }

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const opacity = (1 - distance / 150) * 0.3;
          ctx.strokeStyle = `rgba(0, 255, 159, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    nodes.forEach(node => {
      node.pulse += 0.02;
      const pulseSize = Math.sin(node.pulse) * 0.5 + 1;

      ctx.fillStyle = 'rgba(0, 255, 159, 0.8)';
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * pulseSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(0, 255, 159, 0.1)';
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * pulseSize * 3, 0, Math.PI * 2);
      ctx.fill();

      node.x += node.vx;
      node.y += node.vy;

      const mdx = node.x - mouseX;
      const mdy = node.y - mouseY;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 100) {
        node.vx += mdx * 0.0001;
        node.vy += mdy * 0.0001;
      }

      if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
      if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

      const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
      if (speed > 1) {
        node.vx *= 0.99;
        node.vy *= 0.99;
      }
    });

    animationFrame = requestAnimationFrame(draw);
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
}

function initAccessText() {
  const accessText = document.getElementById('accessText');
  if (!accessText) return;

  const message = 'hidden interface detected';
  let index = 0;

  function typeAccess() {
    if (index < message.length) {
      accessText.textContent = message.substring(0, index + 1);
      index++;
      setTimeout(typeAccess, 80);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeAccess();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const accessSection = document.getElementById('access-section');
  if (accessSection) {
    observer.observe(accessSection);
  }
}

function initTimestamp() {
  const timestampEl = document.getElementById('timestamp');
  if (!timestampEl) return;

  function updateTime() {
    const now = new Date();
    const formatted = now.toISOString().replace('T', ' ').substring(0, 19);
    timestampEl.textContent = formatted + ' UTC';
  }

  updateTime();
  setInterval(updateTime, 1000);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

function initWindowAnimations() {
  const windows = document.querySelectorAll('.os-window');

  windows.forEach((win, index) => {
    win.style.animationDelay = `${index * 0.2}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  windows.forEach(win => observer.observe(win));
}

document.addEventListener('keydown', (e) => {
  if (e.key === '`' || e.key === '~') {
    e.preventDefault();
    const terminal = document.getElementById('terminal');
    if (terminal) {
      terminal.classList.remove('hidden');
      const input = document.getElementById('terminalInput');
      if (input) input.focus();
    }
  }
});

let secretBuffer = '';
document.addEventListener('keypress', (e) => {
  secretBuffer += e.key;

  if (secretBuffer.includes(':root') || secretBuffer.includes('fsociety')) {
    secretBuffer = '';

    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
      window.location.href = '/system.html';
    } else {
      const terminal = document.getElementById('terminal');
      if (terminal) {
        terminal.classList.remove('hidden');
        const input = document.getElementById('terminalInput');
        if (input) input.focus();
      }
    }
  }

  if (secretBuffer.length > 20) {
    secretBuffer = secretBuffer.slice(-10);
  }
});

export { initPage };
