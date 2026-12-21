(function () {
  const KEYMAP = {
    left:  { code: 'ArrowLeft',  key: 'ArrowLeft' },
    right: { code: 'ArrowRight', key: 'ArrowRight' },
    fire:  { code: 'Space',      key: ' ' }
  };
  const state = { left: false, right: false, fire: false };
  let running = false, hands = null, camera = null;

  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:99999;background:#111;color:#fff;padding:10px;border-radius:8px;font:14px/1.4 sans-serif;width:220px;';
  panel.innerHTML = '<div id="g-status">手势控制未启用</div><button id="g-toggle" style="margin-top:6px;width:100%;padding:6px;cursor:pointer;">启用手势控制</button><canvas id="g-canvas" width="160" height="120" style="margin-top:8px;width:100%;background:#000;display:none;"></canvas>';
  document.body.appendChild(panel);

  const statusEl = panel.querySelector('#g-status');
  const toggleBtn = panel.querySelector('#g-toggle');
  const canvas = panel.querySelector('#g-canvas');
  const ctx = canvas.getContext('2d');

  const video = document.createElement('video');
  video.style.display = 'none';
  video.setAttribute('playsinline', '');
  document.body.appendChild(video);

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
      statusEl.textContent = '模型未加载，检查网络或CDN';
      return;
    }
    statusEl.textContent = '正在加载模型...';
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
      window.__gestureState = { active: true, x: 1 - lm[9].x };
      const x = lm[9].x;
      const pinch = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y);
      const left = x < 0.42;
      const right = x > 0.58;
      const fire = pinch < 0.06;
      setState('left', left && !right);
      setState('right', right && !left);
      setState('fire', fire);
      drawHand(lm);
      statusEl.textContent = `手势中：${left ? '左 ' : ''}${right ? '右 ' : ''}${fire ? '开火' : ''}`.trim() || '手势中';
    });
    camera = new window.Camera(video, {
      onFrame: async () => { await hands.send({ image: video }); },
      width: 640, height: 480
    });
    await camera.start();
    running = true;
    toggleBtn.textContent = '停止手势控制';
    statusEl.textContent = '请把手放到摄像头前';
  }

  function stop() {
    running = false;
    releaseAll();
        window.__gestureState = { active: false };
    if (camera && camera.stop) camera.stop();
    toggleBtn.textContent = '启用手势控制';
    statusEl.textContent = '手势控制已停止';
    drawHand(null);
  }

  toggleBtn.addEventListener('click', async () => {
    if (running) stop();
    else {
      try { await start(); }
      catch (e) { statusEl.textContent = '启动失败：' + e.message; }
    }
  });
})();
