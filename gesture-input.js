(function () {
  const KEYMAP = {
    left:  { code: 'ArrowLeft',  key: 'ArrowLeft' },
    right: { code: 'ArrowRight', key: 'ArrowRight' },
    fire:  { code: 'Space',      key: ' ' }
  };
  const state = { left: false, right: false, fire: false };
  let running = false, hands = null, camera = null;
  let collapsed = false;
  const SIZES = [104, 136, 168];
  let sizeIdx = 1;

  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:99999;background:rgba(17,17,17,.85);color:#fff;padding:6px 8px;border-radius:10px;font:12px/1.35 sans-serif;width:136px;user-select:none;touch-action:none;';
  panel.innerHTML = `
    <div id="g-head" style="display:flex;align-items:center;gap:4px;cursor:move;">
      <span id="g-status" style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">手势未启用</span>
      <button id="g-size" title="切换大小" style="border:0;background:#333;color:#fff;border-radius:6px;padding:2px 5px;font-size:11px;">⤢</button>
      <button id="g-collapse" title="折叠/展开" style="border:0;background:#333;color:#fff;border-radius:6px;padding:2px 6px;font-size:11px;">–</button>
    </div>
    <div id="g-body" style="margin-top:6px;">
      <button id="g-toggle" style="width:100%;padding:5px;border:0;border-radius:6px;cursor:pointer;font-size:12px;background:#eee;color:#111;">启用手势</button>
      <canvas id="g-canvas" width="160" height="120" style="margin-top:6px;width:100%;height:auto;background:#000;border-radius:6px;display:none;"></canvas>
    </div>
  `;
  document.body.appendChild(panel);

  const headEl = panel.querySelector('#g-head');
  const bodyEl = panel.querySelector('#g-body');
  const statusEl = panel.querySelector('#g-status');
  const toggleBtn = panel.querySelector('#g-toggle');
  const collapseBtn = panel.querySelector('#g-collapse');
  const sizeBtn = panel.querySelector('#g-size');
  const canvas = panel.querySelector('#g-canvas');
  const ctx = canvas.getContext('2d');

  const video = document.createElement('video');
  video.style.display = 'none';
  video.setAttribute('playsinline', '');
  document.body.appendChild(video);

  function applySize() {
    if (collapsed) return;
    panel.style.width = SIZES[sizeIdx] + 'px';
  }

  function setCollapsed(v) {
    collapsed = v;
    bodyEl.style.display = collapsed ? 'none' : 'block';
    sizeBtn.style.display = collapsed ? 'none' : 'inline-block';
    collapseBtn.textContent = collapsed ? '+' : '–';
    if (collapsed) {
      panel.style.width = 'auto';
      panel.style.maxWidth = '130px';
      statusEl.style.maxWidth = '86px';
    } else {
      panel.style.maxWidth = 'none';
      statusEl.style.maxWidth = 'none';
      applySize();
    }
  }

  collapseBtn.addEventListener('click', () => setCollapsed(!collapsed));
  sizeBtn.addEventListener('click', () => {
    sizeIdx = (sizeIdx + 1) % SIZES.length;
    applySize();
  });

  let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
  headEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    const r = panel.getBoundingClientRect();
    ox = r.left; oy = r.top; sx = e.clientX; sy = e.clientY;
    panel.style.right = 'auto'; panel.style.bottom = 'auto';
    panel.style.left = ox + 'px'; panel.style.top = oy + 'px';
    headEl.setPointerCapture(e.pointerId);
  });
  headEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const nx = Math.max(4, Math.min(window.innerWidth - panel.offsetWidth - 4, ox + e.clientX - sx));
    const ny = Math.max(4, Math.min(window.innerHeight - panel.offsetHeight - 4, oy + e.clientY - sy));
    panel.style.left = nx + 'px'; panel.style.top = ny + 'px';
  });
  headEl.addEventListener('pointerup', () => { dragging = false; });

  function fireKey(name, down) {
    const k = KEYMAP[name];
    if (!k) return;
    document.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', {
      key: k.key, code: k.code, bubbles: true, cancelable: true
    }));
  }
  function setState(name, on) {
    if (state[name] === on) return;
    state[name] = on;
    fireKey(name, on);
  }
  function releaseAll() {
    setState('left', false); setState('right', false); setState('fire', false);
  }

  function drawHand(lm) {
    canvas.style.display = 'block';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!lm) return;
    ctx.fillStyle = '#0f0';
    for (const p of lm) {
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  async function start() {
    if (running) return;
    if (!window.Hands || !window.Camera) {
      statusEl.textContent = '模型未加载';
      return;
    }
    statusEl.textContent = '加载模型...';
    hands = new window.Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`
    });
    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 0,
      minDetectionConfidence: 0.6,
      minTrackingConfidence: 0.6
    });
    hands.onResults((results) => {
      const lm = results.multiHandLandmarks && results.multiHandLandmarks[0];
      if (!lm) {
        releaseAll();
        drawHand(null);
        window.__gestureState = { active: false };
        statusEl.textContent = '未检测到手';
        return;
      }
      const x = lm[9].x;
      const pinch = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y);
      const left = x < 0.42;
      const right = x > 0.58;
      const fire = pinch < 0.06;

      window.__gestureState = { active: true, x: 1 - x };
      setState('left', left && !right);
      setState('right', right && !left);
      setState('fire', fire);

      drawHand(lm);
      const dir = left ? '左' : right ? '右' : '中';
      statusEl.textContent = `手势:${dir}${fire ? ' 开火' : ''}`;
    });

    camera = new window.Camera(video, {
      onFrame: async () => { await hands.send({ image: video }); },
      width: 640, height: 480
    });
    await camera.start();
    running = true;
    toggleBtn.textContent = '停止手势';
    statusEl.textContent = '请把手放到镜头前';
  }

  function stop() {
    running = false;
    releaseAll();
    window.__gestureState = { active: false };
    if (camera && camera.stop) camera.stop();
    toggleBtn.textContent = '启用手势';
    statusEl.textContent = '手势已停止';
    drawHand(null);
  }

  toggleBtn.addEventListener('click', async () => {
    if (running) stop();
    else {
      try { await start(); }
      catch (e) { statusEl.textContent = '启动失败:' + e.message; }
    }
  });

  if (window.innerWidth < 600) setCollapsed(true);
})();
