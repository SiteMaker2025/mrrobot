document.addEventListener('DOMContentLoaded', initSystemTerminal);

function initBlinkingBackground() {
  const terminalScroll = document.getElementById('systemTerminalScroll');
  if (!terminalScroll) return;

  function blink() {
    const colors = ['#000000', '#00ff9f', '#ff3b3b'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    terminalScroll.style.backgroundColor = color;

    setTimeout(() => {
      terminalScroll.style.backgroundColor = '#000000';
    }, 100 + Math.random() * 200);

    setTimeout(blink, 1000 + Math.random() * 3000);
  }

  blink();
}

document.addEventListener('DOMContentLoaded', initBlinkingBackground);

function initSystemTerminal() {
  const input = document.getElementById('systemTerminalInput');
  const output = document.getElementById('systemTerminalOutput');
  const scroll = document.getElementById('systemTerminalScroll');
  const historyList = document.getElementById('historyList');
  const hiddenLayer = document.getElementById('hiddenLayer');

  if (!input || !output) return;

  let history = [];
  let historyIndex = -1;
  let accessMode = false;
  let attempts = 0;

  let unlocked = {
    stage2: false,
    daemon: false
  };

  input.focus();
  document.addEventListener('click', () => input.focus());

  boot();

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      const cmd = input.value.trim().toLowerCase();
      if (!cmd) return;

      addLine(`root@fsociety:~# ${cmd}`);
      history.push(cmd);
      updateHistory();
      historyIndex = history.length;

      input.value = '';

      if (accessMode) {
        handleAccess(cmd);
      } else {
        processCommand(cmd);
      }
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = history[historyIndex];
      }
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        input.value = history[historyIndex];
      } else {
        input.value = '';
      }
    }
  });

  function processCommand(cmd) {
    const commands = {

      help: () => {
        addLine('');
        addLine('commands:');
        addLine('- help');
        addLine('- whoami');
        addLine('- scan');
        addLine('- decrypt');
        addLine('- access');
        addLine('- clear');
        addLine('- exit');
        addLine('');
      },

      whoami: () => {
        addLine('');
        addLine('user: unknown');
        addLine('role: observer');
        addLine('access: restricted');
        addLine('');
        addLine('"Hello, friend."');
        addLine('');
      },

      scan: () => {
        addLine('');
        addLine('scanning...');

        setTimeout(() => addLine('[+] nodes found'), 400);
        setTimeout(() => addLine('[+] vulnerabilities detected'), 900);
        setTimeout(() => addLine('[+] hidden layers present'), 1400);
        setTimeout(() => addLine('scan complete'), 1800);
      },

      decrypt: () => {
        addLine('');
        addLine('processing...');

        setTimeout(() => addLine('pattern recognized'), 800);
        setTimeout(() => addLine('"the system is the enemy"'), 1400);
      },

      access: () => {
        addLine('');
        addLine('enter key:');
        accessMode = true;
      },

      clear: () => {
        output.innerHTML = '';
      },

      exit: () => {
        window.location.href = '/';
      },


      robot: () => {
        addLine('');
        addLine('"Sometimes I dream of saving the world."');
        addLine('"Saving everyone from the invisible hand..."');
        addLine('');
      },

      elliot: () => {
        addLine('');
        addLine('subject: ELLIOT ALDERSON');
        addLine('status: COMPROMISED');
        addLine('');
        addLine('"I am Mr. Robot."');

        unlocked.stage2 = true;
        addLine('');
        addLine('[NEW COMMAND UNLOCKED: stage2]');
      },

      darlene: () => {
        addLine('');
        addLine('fsociety core member');
        addLine('status: ACTIVE');
        addLine('');
      },

      whiterose: () => {
        addLine('');
        addLine('threat_level: MAXIMUM');
        addLine('"Time is the enemy."');

        unlocked.daemon = true;
        addLine('');
        addLine('[BACKGROUND PROCESS ENABLED]');
      },

      ecorp: () => {
        addLine('');
        addLine('[5/9 ATTACK SUCCESSFUL]');
        addLine('');
      },

      "5/9": () => {
        addLine('');
        addLine('[EXECUTING 5/9 PROTOCOL]');

        setTimeout(() => {
          if (window.triggerSignalInterrupt) triggerSignalInterrupt();
          document.body.style.filter = 'invert(1)';
        }, 500);

        setTimeout(() => {
          addLine('debt reset in progress...');
        }, 1000);

        setTimeout(() => {
          document.body.style.filter = '';
          addLine('[GLOBAL RESET COMPLETE]');
          addLine('');
        }, 2000);
      },

      darkarmy: () => {
        addLine('');
        addLine('[CONNECTION INTERCEPTED]');
        setTimeout(() => addLine('you should not be here.'), 500);
        setTimeout(() => {
          if (window.triggerSignalInterrupt) triggerSignalInterrupt();
        }, 1000);
      },

      mirror: () => {
        addLine('');
        addLine('you are the system.');
      },

      stage2: () => {
        if (!unlocked.stage2) {
          addLine('command not found');
          return;
        }

        addLine('');
        addLine('[STAGE 2 INIT]');

        setTimeout(() => {
          if (window.triggerSignalInterrupt) triggerSignalInterrupt();
        }, 500);

        setTimeout(() => {
          addLine('control is gone.');
        }, 1000);
      },

      daemon: () => {
        if (!unlocked.daemon) {
          addLine('permission denied');
          return;
        }

        addLine('');
        addLine('daemon process awakened...');
        setTimeout(() => addLine('watching...'), 800);
      },

      broke: () => {
  addLine('');
  addLine('[SYSTEM FAILURE INITIATED]', 'error');
  addLine('Type "stop" to terminate the sequence.', 'warning');

  const glitchLines = [
    '01010101 10101010 11001100 00110011',
    'ERROR: STACK OVERFLOW DETECTED',
    '!!! CORRUPTION 0xDEAD00FF !!!',
    'segmentation fault @ 0xBEEFCAFE',
    '!!! MEMORY LEAK FOUND !!!',
    'unhandled exception thrown',
    '!!! SYSTEM INCONSISTENCY !!!',
    '!!! EXECUTION HALTED !!!',
    'access violation at 0x0040FADE',
    'data stream corrupted',
    '!!! WARNING: UNSTABLE ENVIRONMENT !!!',
    'process terminated unexpectedly',
    'kernel panic detected',
    '!!! FATAL ERROR !!!',
    'random bytes: ' + Math.random().toString(36).substring(2, 12)
  ];

  window.brokenMode = true;

  const output = document.getElementById('systemTerminalOutput');
  const scroll = document.getElementById('systemTerminalScroll');

  function generateGlitchLine() {
    if (!window.brokenMode) return; 

    const lineText = glitchLines[Math.floor(Math.random() * glitchLines.length)];
    const line = document.createElement('div');
    line.className = 'terminal-line error glitch-text';
    line.textContent = lineText;
    output.appendChild(line);

    if (window.corruptText && Math.random() > 0.4) {
      corruptText(line, 1000 + Math.random() * 1000);
    }

    line.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 6 - 3}px)`;
    line.style.opacity = 0.7 + Math.random() * 0.3;
    scroll.scrollTop = scroll.scrollHeight;

    setTimeout(generateGlitchLine, 50 + Math.random() * 150);
  }

  generateGlitchLine();
},
stop: () => {
  if (window.brokenMode) {
    window.brokenMode = false;
    addLine('SYSTEM FAILURE TERMINATED', 'success');
  } else {
    addLine('No active system failure.', 'warning');
  }
},

    };

    if (commands[cmd]) {
      commands[cmd]();
    } else {
      addLine(`command not found: ${cmd}`);
      addLine('type "help" for commands');
      addLine('');
    }
  }

  function handleAccess(key) {
    accessMode = false;

    addLine('verifying...');

    setTimeout(() => {
      if (key === 'fsociety') {
        addLine('[OK]');
        addLine('access granted');
        addLine('hidden layer unlocked');

        setTimeout(() => {
          hiddenLayer.classList.add('active');
        }, 500);

      } else {
        attempts++;
        addLine('[ERROR] invalid key');
        addLine(`attempt ${attempts}/3`);

        if (attempts >= 3) {
          addLine('[LOCKED]');
          attempts = 0;
        }
      }
    }, 800);
  }

  function addLine(text) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.textContent = text;
    output.appendChild(line);

    if (Math.random() > 0.85 && window.corruptText) {
      setTimeout(() => {
        corruptText(line, 500);
      }, 100);
    }

    scroll.scrollTop = scroll.scrollHeight;
  }

  function updateHistory() {
    if (!historyList) return;

    historyList.innerHTML = '';
    history.slice(-10).reverse().forEach(cmd => {
      const el = document.createElement('div');
      el.textContent = cmd;
      historyList.appendChild(el);
    });
  }

  function boot() {
    addLine('> boot_sequence --silent');
    setTimeout(() => addLine('[OK] interface loaded'), 300);
    setTimeout(() => addLine('[OK] secure shell enabled'), 600);
    setTimeout(() => addLine('[OK] anonymous routing active'), 900);
    setTimeout(() => addLine('[OK] tunnel established'), 1200);
    setTimeout(() => addLine(''), 1500);
  }

  setInterval(() => {
    if (Math.random() > 0.85) {
      addLine('...');
    }

    if (Math.random() > 0.93) {
      addLine('system watching...');
    }

    if (Math.random() > 0.96 && window.triggerSignalInterrupt) {
      triggerSignalInterrupt();
    }
  }, 8000);
}