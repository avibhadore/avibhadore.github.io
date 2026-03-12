(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');

  // --- Tweak these to taste ---
  const SPACING = 48;                        // distance between stars
  const OUTER_R = 5.5;                       // star tip radius
  const INNER_R = 2.2;                       // star inner radius (lower = spikier)
  const POINTS  = 6;                         // number of star points (try 5 or 6)
  const SPEED   = 0.025;                      // px per frame — lower is slower
  const COLOR   = 'rgba(155, 133, 100, 0.5)';

  let offset = 0;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawStar(x, y) {
    const step = Math.PI / POINTS;
    ctx.beginPath();
    for (let i = 0; i < POINTS * 2; i++) {
      const r     = i % 2 === 0 ? OUTER_R : INNER_R;
      const angle = i * step - Math.PI / 2;
      const px    = x + Math.cos(angle) * r;
      const py    = y + Math.sin(angle) * r;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = COLOR;

    // Centre column bounds — stars inside here are skipped
    const colW = Math.min(780, canvas.width);
    const colL = (canvas.width - colW) / 2;
    const colR = colL + colW;

    // Staggered rows repeat every 2 rows, so the true vertical
    // period is SPACING * 2. Wrapping offset within that period
    // guarantees a perfectly seamless diagonal loop.
    const period = SPACING * 2;
    const o      = offset % period;

    const cols = Math.ceil(canvas.width  / SPACING) + 4;
    const rows = Math.ceil(canvas.height / period)  * 2 + 4;

    for (let row = -2; row < rows; row++) {
      const stagger = (row % 2 === 0) ? 0 : SPACING / 2;
      for (let col = -2; col < cols; col++) {
        const x = col * SPACING + stagger + o;
        const y = row * SPACING + o;
        if (x > colL - OUTER_R && x < colR + OUTER_R) continue;
        drawStar(x, y);
      }
    }

    offset += SPEED;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();
