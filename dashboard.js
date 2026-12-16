(function () {
  const history = [];
  const MAX_POINTS = 60;

  const style = document.createElement('style');
  style.textContent = `
    #jk-dash {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0f172a; color: #f8fafc; padding: 14px; border-radius: 16px;
      max-width: 960px; margin: 10px auto; box-shadow: 0 10px 30px rgba(0,0,0,0.45);
    }
    .jk-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .jk-title { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .jk-btn { background: #1e293b; color: #cbd5e1; border: 1px solid #334155; padding: 6px 12px; border-radius: 8px; cursor: pointer; font-size: 12px; }
    .jk-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 12px; }
    .jk-card { background: #1e293b; border-radius: 14px; padding: 14px; border: 1px solid #334155; transition: border-color 0.3s, box-shadow 0.3s; }
    .jk-card-title { font-size: 13px; color: #94a3b8; margin-bottom: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
    .val-pos { color: #22c55e !important; }
    .val-neg { color: #ef4444 !important; }
    .val-zero { color: #94a3b8 !important; }
    .bg-pos { border-color: rgba(34, 197, 94, 0.65) !important; box-shadow: inset 0 0 24px rgba(34, 197, 94, 0.12); }
    .bg-neg { border-color: rgba(239, 68, 68, 0.65) !important; box-shadow: inset 0 0 24px rgba(239, 68, 68, 0.12); }
    .flow-box { display: flex; align-items: center; justify-content: space-between; margin: 12px 0 4px; padding: 10px; background: #0f172a; border-radius: 12px; }
    .flow-node { text-align: center; width: 72px; }
    .flow-icon { font-size: 24px; }
    .flow-label { font-size: 11px; color: #94a3b8; margin-top: 2px; font-weight: 600; }
    .flow-line { flex: 1; height: 5px; background: #334155; position: relative; margin: 0 6px; border-radius: 3px; overflow: hidden; }
    .flow-dots { position: absolute; inset: 0; background-size: 20px 5px; }
    @keyframes flowRight { from { background-position: 0 0; } to { background-position: 40px 0; } }
    @keyframes flowLeft { from { background-position: 40px 0; } to { background-position: 0 0; } }
    .anim-charge { background-image: linear-gradient(90deg, #22c55e 55%, transparent 55%); animation: flowRight 0.7s linear infinite; }
    .anim-discharge { background-image: linear-gradient(90deg, #ef4444 55%, transparent 55%); animation: flowLeft 0.7s linear infinite; }
    .big-num { font-size: 30px; font-weight: 800; line-height: 1.1; }
    .sub-num { font-size: 16px; font-weight: 700; margin-top: 4px; }
    .bat-row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #283548; font-size: 13px; }
    .bat-row:last-child { border-bottom: none; }
    .soc-bar { height: 9px; background: #0f172a; border-radius: 5px; overflow: hidden; margin: 8px 0 10px; }
    .soc-fill { height: 100%; background: linear-gradient(90deg, #3b82f6, #22c55e); transition: width 0.5s; }
    canvas { width: 100%; height: 120px; display: block; margin-top: 6px; }
  `;
  document.head.appendChild(style);

  const dash = document.createElement('div');
  dash.id = 'jk-dash';
  dash.innerHTML = `
    <div class="jk-header">
      <div class="jk-title">⚡ Монітор JK BMS <span id="jk-status" style="font-size:12px;color:#22c55e;">● Онлайн</span></div>
      <button class="jk-btn" id="toggle-raw">Сховати стандартний список</button>
    </div>
    <div class="jk-grid">
      <div class="jk-card" id="card-main">
        <div class="jk-card-title">⚡ Разом: Батарея 1 + 2</div>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div class="big-num" id="v-12C">-- W</div>
            <div class="sub-num" id="v-12B">-- A</div>
          </div>
          <svg width="88" height="88" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#0f172a" stroke-width="10" fill="none"/>
            <circle id="arc-soc" cx="50" cy="50" r="40" stroke="#22c55e" stroke-width="10" fill="none"
              stroke-dasharray="251.2" stroke-dashoffset="251.2" stroke-linecap="round" transform="rotate(-90 50 50)"/>
            <text id="t-12A" x="50" y="55" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="bold">--%</text>
          </svg>
        </div>
        <div class="flow-box">
          <div class="flow-node"><div class="flow-icon">☀️🔌</div><div class="flow-label">Заряд</div></div>
          <div class="flow-line"><div class="flow-dots" id="flow-in"></div></div>
          <div class="flow-node"><div class="flow-icon">🔋</div><div class="flow-label" id="flow-mode">Очікування</div></div>
          <div class="flow-line"><div class="flow-dots" id="flow-out"></div></div>
          <div class="flow-node"><div class="flow-icon">🏠</div><div class="flow-label">Дім</div></div>
        </div>
      </div>

      <div class="jk-card">
        <div class="jk-card-title">📈 Графік потужності (W)</div>
        <canvas id="pwr-chart" width="340" height="120"></canvas>
      </div>
    </div>

    <div class="jk-grid" style="margin-top:12px;">
      ${[1, 2, 3].map(i => `
        <div class="jk-card" id="card-b${i}">
          <div class="jk-card-title" style="display:flex;justify-content:space-between;">
            <span>🔋 Батарея ${i}${i === 3 ? ' (Окрема)' : ''}</span>
            <span id="v-${i}B" style="color:#f8fafc;font-size:15px;">--%</span>
          </div>
          <div class="soc-bar"><div class="soc-fill" id="bar-${i}" style="width:0%"></div></div>
          <div class="bat-row"><span>Напруга</span><strong id="v-${i}C">-- V</strong></div>
          <div class="bat-row"><span>Струм</span><strong id="v-${i}D">-- A</strong></div>
          <div class="bat-row"><span>Потужність</span><strong id="v-${i}E">-- W</strong></div>
          <div class="bat-row"><span>Розбаланс</span><strong id="v-${i}F">-- V</strong></div>
          <div class="bat-row"><span>Комірки (мін/макс)</span><span><strong id="v-${i}G">--</strong> / <strong id="v-${i}H">--</strong></span></div>
          <div class="bat-row"><span>Температура</span><strong id="v-${i}I">-- °C</strong></div>
        </div>
      `).join('')}
    </div>
  `;

  window.addEventListener('DOMContentLoaded', () => {
    document.body.insertBefore(dash, document.body.firstChild);
    const appRoot = document.querySelector('esp-app');
    let hidden = false;
    document.getElementById('toggle-raw').onclick = (e) => {
      hidden = !hidden;
      if (appRoot) appRoot.style.display = hidden ? 'none' : 'block';
      e.target.textContent = hidden ? 'Показати стандартний список' : 'Сховати стандартний список';
    };
  });

  function colorClass(val) {
    if (val > 0.05) return 'val-pos';
    if (val < -0.05) return 'val-neg';
    return 'val-zero';
  }

  function drawChart() {
    const c = document.getElementById('pwr-chart');
    if (!c || history.length < 2) return;
    const ctx = c.getContext('2d');
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);

    const maxAbs = Math.max(100, ...history.map(v => Math.abs(v)));
    const midY = h / 2;

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, midY); ctx.lineTo(w, midY); ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.beginPath();
    history.forEach((val, idx) => {
      const x = (idx / (MAX_POINTS - 1)) * w;
      const y = midY - (val / maxAbs) * (midY - 8);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    const last = history[history.length - 1];
    ctx.strokeStyle = last > 0 ? '#22c55e' : (last < 0 ? '#ef4444' : '#64748b');
    ctx.stroke();
  }

  function updateUI(name, value, stateText) {
    const code = name.split(' ')[0];
    const el = document.getElementById('v-' + code);
    if (el) {
      el.textContent = stateText;
      if (['12B', '12C', '1D', '1E', '2D', '2E', '3D', '3E'].includes(code)) {
        el.className = (code === '12C' ? 'big-num ' : (code === '12B' ? 'sub-num ' : '')) + colorClass(value);
      }
      if (['1F', '2F', '3F'].includes(code)) {
        el.style.color = value > 0.02 ? '#ef4444' : (value > 0.01 ? '#eab308' : '#22c55e');
      }
    }

    if (['1B', '2B', '3B'].includes(code)) {
      const bar = document.getElementById('bar-' + code[0]);
      if (bar) bar.style.width = Math.min(100, Math.max(0, value)) + '%';
    }

    if (code === '12A') {
      const arc = document.getElementById('arc-soc');
      const txt = document.getElementById('t-12A');
      if (arc && txt) {
        const offset = 251.2 - (251.2 * Math.min(100, Math.max(0, value))) / 100;
        arc.style.strokeDashoffset = offset;
        arc.style.stroke = value < 25 ? '#ef4444' : (value < 50 ? '#eab308' : '#22c55e');
        txt.textContent = value.toFixed(0) + '%';
      }
    }

    if (code === '12C' && !isNaN(value)) {
      const card = document.getElementById('card-main');
      const fIn = document.getElementById('flow-in');
      const fOut = document.getElementById('flow-out');
      const fMode = document.getElementById('flow-mode');

      card.classList.remove('bg-pos', 'bg-neg');
      fIn.className = 'flow-dots';
      fOut.className = 'flow-dots';

      if (value > 5) {
        card.classList.add('bg-pos');
        fIn.classList.add('anim-charge');
        fMode.textContent = 'Заряд';
        fMode.style.color = '#22c55e';
      } else if (value < -5) {
        card.classList.add('bg-neg');
        fOut.classList.add('anim-discharge');
        fMode.textContent = 'Розряд';
        fMode.style.color = '#ef4444';
      } else {
        fMode.textContent = 'Очікування';
        fMode.style.color = '#94a3b8';
      }

      history.push(value);
      if (history.length > MAX_POINTS) history.shift();
      drawChart();
    }
  }

  const evtSource = new EventSource('/events');
