document.addEventListener('DOMContentLoaded', initTerminal);

function initTerminal() {
  const terminal = document.getElementById('terminal');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalClose = document.getElementById('terminalClose');

  if (!terminal || !terminalInput) return;

  let commandHistory = [];
  let historyIndex = -1;
  let accessAttempts = 0;

  if (terminalClose) {
    terminalClose.addEventListener('click', () => {
      terminal.classList.add('hidden');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !terminal.classList.contains('hidden')) {
      terminal.classList.add('hidden');
    }
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim().toLowerCase();
      if (command) {
        commandHistory.push(command);
        historyIndex = commandHistory.length;
        processCommand(command);
        terminalInput.value = '';
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  function processCommand(cmd) {
    addLine(`> ${cmd}`, '');

    const commands = {
      help: () => {
        addLine('', '');
        addLine('commands:', '');
        addLine('  help      - show available commands', '');
        addLine('  whoami    - display current user', '');
        addLine('  scan      - scan network for vulnerabilities', '');
        addLine('  decrypt   - attempt to decrypt hidden data', '');
        addLine('  access    - access restricted systems', '');
        addLine('  status    - show system status', '');
        addLine('  history   - show command history', '');
        addLine('  clear     - clear terminal', '');
        addLine('  exit      - close terminal', '');
        addLine('', '');
      },

      whoami: () => {
        addLine('', '');
        addLine('user: unknown', '');
        addLine('role: observer', '');
        addLine('access_level: restricted', '');
        addLine('identity: fragmented', '');
        addLine('', '');
        addLine('"Hello, friend."', 'warning');
        addLine('', '');
      },

      scan: () => {
        addLine('', '');
        addLine('initiating network scan...', '');

        setTimeout(() => {
          addLine('[+] nodes found: 47', 'success');
        }, 500);

        setTimeout(() => {
          addLine('[+] vulnerabilities detected: 12', 'warning');
        }, 1000);

        setTimeout(() => {
          addLine('[+] hidden layers present', 'success');
        }, 1500);

        setTimeout(() => {
          addLine('[!] encrypted data streams detected', 'warning');
        }, 2000);

        setTimeout(() => {
          addLine('', '');
          addLine('scan complete.', '');
          addLine('', '');
        }, 2500);
      },

      decrypt: () => {
        addLine('', '');
        addLine('processing...', '');

        setTimeout(() => {
          addLine('analyzing encryption patterns...', '');
        }, 500);

        setTimeout(() => {
          addLine('[+] AES-256 detected', '');
        }, 1000);

        setTimeout(() => {
          addLine('[+] pattern recognized', 'success');
        }, 1500);

        setTimeout(() => {
          addLine('', '');
          addLine('partial decrypt successful:', '');
          addLine('"...Evil Corp is not the enemy..."', 'warning');
          addLine('"...the system is designed to fail..."', 'warning');
          addLine('"...we are all part of the machine..."', 'warning');
          addLine('', '');
        }, 2000);
      },

      access: () => {
        addLine('', '');
        addLine('enter key:', '');
        addLine('_', 'blink');

        const keyHandler = (e) => {
          if (e.key === 'Enter') {
            const key = terminalInput.value.trim().toLowerCase();
            terminalInput.value = '';
            processAccessKey(key);
            terminalInput.removeEventListener('keydown', keyHandler);
          }
        };

        terminalInput.addEventListener('keydown', keyHandler);
      },

      status: () => {
        addLine('', '');
        addLine('SYSTEM STATUS', 'success');
        addLine('─────────────────────', '');
        addLine('kernel:        ACTIVE', 'success');
        addLine('network:       CONNECTED', 'success');
        addLine('encryption:    AES-256-GCM', '');
        addLine('tor_routing:   ENABLED', 'success');
        addLine('firewall:      COMPROMISED', 'warning');
        addLine('surveillance:  DETECTED', 'error');
        addLine('', '');
        addLine('threat_level:  ELEVATED', 'warning');
        addLine('', '');
      },

      history: () => {
        addLine('', '');
        if (commandHistory.length === 0) {
          addLine('no history', '');
        } else {
          commandHistory.forEach((cmd, i) => {
            addLine(`${i + 1}. ${cmd}`, '');
          });
        }
        addLine('', '');
      },

      clear: () => {
        terminalOutput.innerHTML = '';
        addLine('terminal cleared.', '');
        addLine('', '');
      },

      exit: () => {
        terminal.classList.add('hidden');
      },

      robot: () => {
        addLine('', '');
        addLine('"Sometimes I dream of saving the world."', 'success');
        addLine('"Saving everyone from the invisible hand..."', '');
        addLine('"The one that brands us with an employee badge."', '');
        addLine('"The one that forces us to work for them."', '');
        addLine('"The one that controls us every single day without us knowing it."', '');
        addLine('', '');
      },

      elliot: () => {
        addLine('', '');
        addLine('subject: ELLIOT ALDERSON', 'success');
        addLine('─────────────────────', '');
        addLine('age: 28', '');
        addLine('occupation: Cybersecurity Engineer', '');
        addLine('employer: Allsafe Cybersecurity [TERMINATED]', '');
        addLine('diagnosis: Social Anxiety, Depression, DID', '');
        addLine('status: COMPROMISED', 'warning');
        addLine('', '');
        addLine('"I am Mr. Robot."', 'error');
        addLine('', '');
      },

      darlene: () => {
        addLine('', '');
        addLine('subject: DARLENE ALDERSON', 'success');
        addLine('─────────────────────', '');
        addLine('relation: Sister', '');
        addLine('role: fsociety Core Member', '');
        addLine('status: ACTIVE', 'success');
        addLine('', '');
        addLine('"We\'re supposed to be the fuckin\' X-Men."', '');
        addLine('', '');
      },

      whiterose: () => {
        addLine('', '');
        addLine('subject: WHITEROSE', 'error');
        addLine('─────────────────────', '');
        addLine('identity: Zhang [Chinese Minister of State Security]', '');
        addLine('organization: Dark Army', '');
        addLine('threat_level: MAXIMUM', 'error');
        addLine('', '');
        addLine('"Have you ever wondered if time is the enemy?"', 'warning');
        addLine('', '');
      },

      ecorp: () => {
        addLine('', '');
        addLine('target: E CORP [EVIL CORP]', 'error');
        addLine('─────────────────────', '');
        addLine('type: Multinational Conglomerate', '');
        addLine('status: COMPROMISED', 'success');
        addLine('debt_erased: $1.2 TRILLION', 'success');
        addLine('', '');
        addLine('[5/9 ATTACK SUCCESSFUL]', 'success');
        addLine('', '');
      }
    };

    if (commands[cmd]) {
      commands[cmd]();
    } else if (cmd === 'fsociety' || cmd === ':root') {
      window.location.href = '/system.html';
    } else {
      addLine(`command not found: ${cmd}`, 'error');
      addLine('type "help" for available commands', '');
      addLine('', '');
    }
  }

  function processAccessKey(key) {
    addLine(`> ${key}`, '');
    addLine('verifying...', '');

    setTimeout(() => {
      if (key === 'fsociety' || key === '5/9' || key === 'mrrobot' || key === 'elliot') {
        addLine('[OK]', 'success');
        addLine('', '');
        addLine('> access granted', 'success');
        addLine('> hidden layer unlocked', 'success');
        addLine('', '');

        setTimeout(() => {
          triggerSignalInterrupt();
          setTimeout(() => {
            window.location.href = '/system.html';
          }, 500);
        }, 1000);
      } else {
        accessAttempts++;
        addLine('[ERROR] invalid key', 'error');
        addLine(`attempt logged (${accessAttempts}/3)`, 'warning');
        addLine('', '');

        if (accessAttempts >= 3) {
          addLine('[LOCKOUT] too many attempts', 'error');
          addLine('connection terminated.', 'error');
          addLine('', '');

          setTimeout(() => {
            terminal.classList.add('hidden');
            accessAttempts = 0;
          }, 2000);
        }
      }
    }, 1000);
  }

  function addLine(text, type) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    if (type) line.classList.add(type);
    line.textContent = text;
    terminalOutput.appendChild(line);

    const body = document.getElementById('terminalBody');
    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }

  function triggerSignalInterrupt() {
    const interrupt = document.getElementById('signalInterrupt');
    if (interrupt) {
      interrupt.classList.remove('hidden');
      interrupt.classList.add('active');

      setTimeout(() => {
        interrupt.classList.remove('active');
        interrupt.classList.add('hidden');
      }, 500);
    }
  }
}

export { initTerminal };
