document.addEventListener('DOMContentLoaded', initNetworkPage);

function initNetworkPage() {
  initNetworkGraph();
  initNodeList();
  initNetworkConsole();
  initExitNode();
}

function initNetworkGraph() {
  const canvas = document.getElementById('networkGraph');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let nodes = [];
  let connections = [];
  let mouseX = 0;
  let mouseY = 0;
  let hoveredNode = null;

  const nodeData = [
    { id: '0xF50C137Y', name: 'fsociety_core', status: 'active', location: 'Coney Island, NY' },
    { id: '0xA13F7B2C', name: 'node_alpha', status: 'active', location: 'Unknown' },
    { id: '0xB24E8C3D', name: 'node_beta', status: 'active', location: 'Moscow, RU' },
    { id: '0xC35F9D4E', name: 'node_gamma', status: 'idle', location: 'Berlin, DE' },
    { id: '0xD46G0E5F', name: 'node_delta', status: 'active', location: 'Shanghai, CN' },
    { id: '0xE57H1F6G', name: 'dark_army_01', status: 'active', location: 'Beijing, CN' },
    { id: '0xF68I2G7H', name: 'relay_node', status: 'active', location: 'TOR Network' },
    { id: '0xG79J3H8I', name: 'exit_node_eu', status: 'active', location: 'Amsterdam, NL' },
    { id: '0xH8AK4I9J', name: 'exit_node_us', status: 'active', location: 'Seattle, WA' },
    { id: '0xI9BL5JAK', name: 'backup_node', status: 'idle', location: 'Iceland' },
    { id: '0xJACM6KBL', name: 'ecorp_tap', status: 'active', location: 'New York, NY' },
    { id: '0xKBDN7LCM', name: 'allsafe_ghost', status: 'offline', location: 'N/A' },
  ];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    initNodes();
  }

  function initNodes() {
    nodes = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.35;

    nodeData.forEach((data, i) => {
      const angle = (i / nodeData.length) * Math.PI * 2 - Math.PI / 2;
      const jitter = (Math.random() - 0.5) * 50;

      nodes.push({
        ...data,
        x: centerX + Math.cos(angle) * (radius + jitter),
        y: centerY + Math.sin(angle) * (radius + jitter),
        radius: data.status === 'active' ? 6 : 4,
        pulse: Math.random() * Math.PI * 2,
        vx: 0,
        vy: 0,
        latency: Math.floor(20 + Math.random() * 180),
        uptime: Math.floor(Math.random() * 999) + 'h'
      });
    });

    connections = [];
    for (let i = 0; i < nodes.length; i++) {
      const numConnections = 2 + Math.floor(Math.random() * 3);
      for (let j = 0; j < numConnections; j++) {
        const target = Math.floor(Math.random() * nodes.length);
        if (target !== i) {
          connections.push({ from: i, to: target });
        }
      }
    }

    updateStats();
  }

  function updateStats() {
    const totalNodes = document.getElementById('totalNodes');
    const activeConnections = document.getElementById('activeConnections');
    const avgLatency = document.getElementById('avgLatency');

    if (totalNodes) totalNodes.textContent = nodes.length;
    if (activeConnections) activeConnections.textContent = connections.length;
    if (avgLatency) {
      const avg = Math.floor(nodes.reduce((sum, n) => sum + n.latency, 0) / nodes.length);
      avgLatency.textContent = `${avg}ms`;
    }
  }

  function draw() {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(34, 34, 34, 0.5)';
    ctx.lineWidth = 0.5;
    const gridSize = 40;

    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    connections.forEach(conn => {
      const from = nodes[conn.from];
      const to = nodes[conn.to];

      const isActive = from.status === 'active' && to.status === 'active';

      ctx.strokeStyle = isActive
        ? 'rgba(0, 255, 159, 0.2)'
        : 'rgba(85, 85, 85, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      if (isActive && Math.random() > 0.98) {
        animatePacket(from, to);
      }
    });

    hoveredNode = null;

    nodes.forEach((node, index) => {
      node.pulse += 0.03;

      const dx = node.x - mouseX;
      const dy = node.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const isHovered = dist < 20;
      if (isHovered) hoveredNode = index;

      const pulseSize = 1 + Math.sin(node.pulse) * 0.2;
      const displayRadius = node.radius * (isHovered ? 1.5 : pulseSize);

      const gradient = ctx.createRadialGradient(
        node.x, node.y, 0,
        node.x, node.y, displayRadius * 4
      );

      const color = node.status === 'active'
        ? '0, 255, 159'
        : node.status === 'idle'
          ? '136, 136, 136'
          : '255, 59, 59';

      gradient.addColorStop(0, `rgba(${color}, 0.3)`);
      gradient.addColorStop(1, `rgba(${color}, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, displayRadius * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgb(${color})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, displayRadius, 0, Math.PI * 2);
      ctx.fill();

      if (isHovered) {
        ctx.fillStyle = 'rgba(0, 255, 159, 0.9)';
        ctx.font = '10px JetBrains Mono';
        ctx.textAlign = 'center';
        ctx.fillText(node.id, node.x, node.y - 20);
      }

      node.x += node.vx;
      node.y += node.vy;
      node.vx *= 0.95;
      node.vy *= 0.95;

      const originalAngle = (index / nodeData.length) * Math.PI * 2 - Math.PI / 2;
      const radius = Math.min(canvas.width, canvas.height) * 0.35;
      const targetX = canvas.width / 2 + Math.cos(originalAngle) * radius;
      const targetY = canvas.height / 2 + Math.sin(originalAngle) * radius;

      node.vx += (targetX - node.x) * 0.001;
      node.vy += (targetY - node.y) * 0.001;
    });

    requestAnimationFrame(draw);
  }

  function animatePacket(from, to) {
    const packet = {
      x: from.x,
      y: from.y,
      progress: 0
    };

    function movePacket() {
      packet.progress += 0.02;

      if (packet.progress >= 1) return;

      packet.x = from.x + (to.x - from.x) * packet.progress;
      packet.y = from.y + (to.y - from.y) * packet.progress;

      ctx.fillStyle = 'rgba(0, 255, 159, 0.8)';
      ctx.beginPath();
      ctx.arc(packet.x, packet.y, 2, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(movePacket);
    }

    movePacket();
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  canvas.addEventListener('click', () => {
    if (hoveredNode !== null) {
      showNodePopup(nodes[hoveredNode]);
    }
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
}

function initNodeList() {
  const nodeList = document.getElementById('nodeList');
  if (!nodeList) return;

  const nodes = [
    { id: '0xF50C137Y', status: 'active' },
    { id: '0xA13F7B2C', status: 'active' },
    { id: '0xB24E8C3D', status: 'active' },
    { id: '0xC35F9D4E', status: 'idle' },
    { id: '0xD46G0E5F', status: 'active' },
    { id: '0xE57H1F6G', status: 'active' },
  ];

  nodeList.innerHTML = nodes.map(node => `
    <div class="node-item" data-id="${node.id}">
      <span class="node-id">${node.id}</span>
      <span class="node-status ${node.status}">${node.status.toUpperCase()}</span>
    </div>
  `).join('');

  nodeList.querySelectorAll('.node-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = item.dataset.id;
      showNodePopup({
        id: id,
        name: 'node_' + id.slice(-4),
        status: item.querySelector('.node-status').textContent.toLowerCase(),
        latency: Math.floor(20 + Math.random() * 180),
        uptime: Math.floor(Math.random() * 999) + 'h',
        location: 'Encrypted'
      });
    });
  });
}

function showNodePopup(node) {
  const popup = document.getElementById('nodePopup');
  if (!popup) return;

  document.getElementById('popupNodeId').textContent = node.id;
  document.getElementById('popupStatus').textContent = node.status.toUpperCase();
  document.getElementById('popupLatency').textContent = node.latency + 'ms';
  document.getElementById('popupUptime').textContent = node.uptime;
  document.getElementById('popupLocation').textContent = node.location;

  popup.classList.remove('hidden');

  popup.querySelector('.popup-close').onclick = () => {
    popup.classList.add('hidden');
  };
}

function initNetworkConsole() {
  const console = document.getElementById('networkConsole');
  if (!console) return;

  const messages = [
    { text: '[PING] node_0xA13F responding', type: '' },
    { text: '[DATA] packet received: 1.2kb', type: '' },
    { text: '[ROUTE] traffic rerouted through TOR', type: 'success' },
    { text: '[WARN] latency spike detected', type: 'warning' },
    { text: '[INFO] encryption verified', type: 'success' },
    { text: '[SCAN] no threats detected', type: '' },
  ];

  function addMessage() {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    const time = new Date().toISOString().substring(11, 19);

    const line = document.createElement('div');
    line.className = 'console-line' + (msg.type ? ' ' + msg.type : '');
    line.textContent = `[${time}] ${msg.text}`;

    console.appendChild(line);

    while (console.children.length > 10) {
      console.removeChild(console.firstChild);
    }

    console.scrollTop = console.scrollHeight;
  }

  setInterval(addMessage, 3000);
}

function initExitNode() {
  const exitNode = document.getElementById('exitNode');
  if (!exitNode) return;

  const exitNodes = [
    'amsterdam-01',
    'seattle-02',
    'berlin-03',
    'tokyo-04',
    'sydney-05'
  ];

  let current = 0;

  function rotate() {
    exitNode.style.opacity = 0;

    setTimeout(() => {
      current = (current + 1) % exitNodes.length;
      exitNode.textContent = exitNodes[current];
      exitNode.style.opacity = 1;
    }, 300);
  }

  setInterval(rotate, 10000);
}

export { initNetworkPage };
