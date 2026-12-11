// Live canvas demos for each project. Each demo: { setup(w, h), frame(ctx, w, h, dt, t) }.
// Demos only animate while on screen and draw a single frame when reduced motion is on.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let C = {};
  const readColors = () => {
    const s = getComputedStyle(document.documentElement);
    C = { ink: s.getPropertyValue('--ink').trim(), ink2: s.getPropertyValue('--ink-2').trim(), dim: s.getPropertyValue('--dim').trim(), line: s.getPropertyValue('--line').trim(), paper: s.getPropertyValue('--paper').trim(), accent: s.getPropertyValue('--accent').trim() };
  };
  readColors();
  addEventListener('themechange', readColors);

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[(Math.random() * arr.length) | 0];

  // ---------- Grid helpers ----------
  /** Perfect maze via recursive backtracker, then knock out extra walls so it has loops. */
  function makeMaze(cols, rows, openness = 0.12) {
    const W = cols * 2 + 1, H = rows * 2 + 1;
    const g = Array.from({ length: H }, () => Array(W).fill(1));
    const stack = [[0, 0]], seen = new Set(['0,0']);
    g[1][1] = 0;
    while (stack.length) {
      const [cx, cy] = stack.at(-1);
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy, dx, dy])
        .filter(([x, y]) => x >= 0 && y >= 0 && x < cols && y < rows && !seen.has(x + ',' + y));
      if (!nb.length) { stack.pop(); continue; }
      const [nx, ny, dx, dy] = pick(nb);
      g[cy * 2 + 1 + dy][cx * 2 + 1 + dx] = 0;
      g[ny * 2 + 1][nx * 2 + 1] = 0;
      seen.add(nx + ',' + ny);
      stack.push([nx, ny]);
    }
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (g[y][x] && Math.random() < openness) g[y][x] = 0;
    return g;
  }
  const free = g => { const out = []; g.forEach((r, y) => r.forEach((v, x) => !v && out.push([x, y]))); return out; };
  function bfs(g, [sx, sy], [tx, ty]) {
    const H = g.length, W = g[0].length, prev = new Map([[sx + ',' + sy, null]]), q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.shift();
      if (x === tx && y === ty) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || g[ny][nx] || prev.has(k)) continue;
        prev.set(k, [x, y]); q.push([nx, ny]);
      }
    }
    const path = []; let cur = [tx, ty];
    if (!prev.has(tx + ',' + ty)) return path;
    while (cur) { path.unshift(cur); cur = prev.get(cur[0] + ',' + cur[1]); }
    return path;
  }
  function drawWalls(ctx, g, s, ox, oy, color) {
    ctx.fillStyle = color;
    g.forEach((r, y) => r.forEach((v, x) => { if (v) ctx.fillRect(ox + x * s + 1, oy + y * s + 1, s - 2, s - 2); }));
  }
  /** Agent that walks BFS paths between random free cells. */
  function agent(g, color) {
    const cells = free(g);
    const a = { color, x: 0, y: 0, path: [], trail: [] };
    [a.x, a.y] = pick(cells);
    a.retarget = () => { a.path = bfs(g, [Math.round(a.x), Math.round(a.y)], pick(cells)); };
    a.step = (dt, speed) => {
      if (a.path.length < 2) return a.retarget();
      const [nx, ny] = a.path[1];
      const dx = nx - a.x, dy = ny - a.y, d = Math.hypot(dx, dy), mv = speed * dt;
      if (d <= mv) { a.x = nx; a.y = ny; a.path.shift(); } else { a.x += dx / d * mv; a.y += dy / d * mv; }
    };
    return a;
  }

  const demos = {
    // A* search visualised step by step
    astar: () => {
      let cols, rows, s, ox, oy, wall, start, goal, open, closed, came, gS, path, phase, hold, shown;
      const key = (x, y) => y * cols + x, h = (x, y) => Math.abs(x - goal[0]) + Math.abs(y - goal[1]);
      function reset(w, hh) {
        s = Math.max(12, Math.floor(Math.min(w / 30, hh / 18)));
        cols = Math.floor(w / s); rows = Math.floor(hh / s);
        ox = (w - cols * s) / 2; oy = (hh - rows * s) / 2;
        start = [1, (rows / 2) | 0]; goal = [cols - 2, (Math.random() * rows) | 0];
        wall = new Uint8Array(cols * rows).map((_, i) => Math.random() < .3 ? 1 : 0);
        wall[key(...start)] = wall[key(...goal)] = 0;
        open = new Map([[key(...start), h(...start)]]); closed = new Set(); came = new Map(); gS = new Map([[key(...start), 0]]);
        path = null; phase = 'search'; hold = 0; shown = 0;
      }
      let W, H;
      return {
        setup(w, hh) { W = w; H = hh; reset(w, hh); },
        frame(ctx, w, hh, dt) {
          if (phase === 'search') for (let n = 0; n < 4 && phase === 'search'; n++) {
            if (!open.size) { phase = 'fail'; break; }
            let best, bf = Infinity;
            for (const [k, f] of open) if (f < bf) { bf = f; best = k; }
            open.delete(best); closed.add(best);
            const x = best % cols, y = (best / cols) | 0;
            if (x === goal[0] && y === goal[1]) { path = [best]; while (came.has(path[0])) path.unshift(came.get(path[0])); phase = 'path'; break; }
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              const nx = x + dx, ny = y + dy, k = key(nx, ny);
              if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || wall[k] || closed.has(k)) continue;
              const ng = gS.get(best) + 1;
              if (ng < (gS.get(k) ?? Infinity)) { gS.set(k, ng); came.set(k, best); open.set(k, ng + h(nx, ny)); }
            }
          } else if (phase === 'path') { shown = Math.min(path.length, shown + dt * 40); if (shown >= path.length) { hold += dt; if (hold > 1.8) reset(W, H); } }
          else if ((hold += dt) > .6) reset(W, H);

          ctx.clearRect(0, 0, w, hh);
          for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
            const k = key(x, y);
            const c = wall[k] ? C.ink2 : closed.has(k) ? C.line : open.has(k) ? C.accent : null;
            if (!c) continue;
            ctx.fillStyle = c; ctx.globalAlpha = wall[k] ? .85 : open.has(k) ? .35 : 1;
            ctx.fillRect(ox + x * s + 1, oy + y * s + 1, s - 2, s - 2);
          }
          ctx.globalAlpha = 1;
          if (path) {
            ctx.strokeStyle = C.accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
            path.slice(0, Math.ceil(shown)).forEach((k, i) => ctx[i ? 'lineTo' : 'moveTo'](ox + (k % cols + .5) * s, oy + (((k / cols) | 0) + .5) * s));
            ctx.stroke();
          }
          for (const [p, c] of [[start, C.ink], [goal, C.accent]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(ox + (p[0] + .5) * s, oy + (p[1] + .5) * s, s * .45, 0, 7); ctx.fill(); }
          ctx.font = '500 11px "Geist Mono", monospace'; ctx.fillStyle = C.dim; ctx.textAlign = 'right';
          ctx.fillText(`EXPLORED ${closed.size}${path ? ' · PATH ' + (path.length - 1) : ''}`, w - 12, hh - 12);
        },
      };
    },

    // AVL tree: insert keys, positions animate as rotations rebalance the tree
    avl: () => {
      let root, nodes, queue, timer, last;
      const height = n => n ? n.h : 0, upd = n => { n.h = 1 + Math.max(height(n.l), height(n.r)); return n; };
      const rotR = y => { const x = y.l; y.l = x.r; x.r = y; upd(y); return upd(x); };
      const rotL = x => { const y = x.r; x.r = y.l; y.l = x; upd(x); return upd(y); };
      function insert(n, k) {
        if (!n) { const m = { k, l: null, r: null, h: 1, x: null, y: null, born: 0 }; nodes.push(m); return m; }
        if (k < n.k) n.l = insert(n.l, k); else n.r = insert(n.r, k);
        upd(n);
        const b = height(n.l) - height(n.r);
        if (b > 1 && k < n.l.k) { last = 'ROTATE RIGHT'; return rotR(n); }
        if (b < -1 && k > n.r.k) { last = 'ROTATE LEFT'; return rotL(n); }
        if (b > 1) { last = 'ROTATE LEFT-RIGHT'; n.l = rotL(n.l); return rotR(n); }
        if (b < -1) { last = 'ROTATE RIGHT-LEFT'; n.r = rotR(n.r); return rotL(n); }
        return n;
      }
      function reset() {
        root = null; nodes = []; timer = 0; last = '';
        const keys = new Set(); while (keys.size < 15) keys.add(((Math.random() * 90) | 0) + 10);
        queue = [...keys];
      }
      function layout(n, depth, lo, hi, w, h, out) {
        if (!n) return;
        n.tx = (lo + hi) / 2; n.ty = 40 + depth * Math.min(70, (h - 70) / 4);
        if (n.x === null) { n.x = n.tx; n.y = n.ty - 20; }
        layout(n.l, depth + 1, lo, n.tx, w, h, out); layout(n.r, depth + 1, n.tx, hi, w, h, out);
      }
      return {
        setup() { reset(); },
        frame(ctx, w, h, dt) {
          timer -= dt;
          if (timer <= 0) {
            if (queue.length) { last = ''; const k = queue.shift(); root = insert(root, k); last = `INSERT ${k}${last ? ' · ' + last : ''}`; timer = 1.1; }
            else { reset(); timer = 1; }
          }
          layout(root, 0, 20, w - 20, w, h);
          ctx.clearRect(0, 0, w, h);
          const walk = (n, f) => { if (!n) return; f(n); walk(n.l, f); walk(n.r, f); };
          walk(root, n => { n.x += (n.tx - n.x) * Math.min(1, dt * 6); n.y += (n.ty - n.y) * Math.min(1, dt * 6); n.born = Math.min(1, n.born + dt * 2); });
          ctx.strokeStyle = C.line; ctx.lineWidth = 1.5;
          walk(root, n => [n.l, n.r].forEach(c => { if (c) { ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(c.x, c.y); ctx.stroke(); } }));
          const r = Math.max(11, Math.min(16, w / 40));
          ctx.font = `500 ${r * .8}px "Geist Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const newest = nodes.at(-1);
          walk(root, n => {
            ctx.fillStyle = n === newest ? C.accent : C.ink; ctx.beginPath(); ctx.arc(n.x, n.y, r * (0.6 + n.born * .4), 0, 7); ctx.fill();
            ctx.fillStyle = C.paper; ctx.fillText(n.k, n.x, n.y + 1);
          });
          ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'right'; ctx.font = '500 11px "Geist Mono", monospace'; ctx.fillStyle = C.dim;
          ctx.fillText(`${last} · HEIGHT ${height(root)}`, w - 12, h - 12);
        },
      };
    },
  };

  // ---------- Runner ----------
  document.querySelectorAll('canvas[data-demo]').forEach(canvas => {
    const demo = demos[canvas.dataset.demo]();
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, visible = false, last = 0, raf = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!r.width || (Math.round(r.width) === w && Math.round(r.height) === h)) return;
      w = Math.round(r.width); h = Math.round(r.height);
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      demo.setup(w, h);
      if (reduce) for (let i = 0; i < 90; i++) demo.frame(ctx, w, h, 1 / 30, i / 30);
    };
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
      demo.frame(ctx, w, h, dt, now / 1000);
      if (visible) raf = requestAnimationFrame(loop);
    };
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce) { resize(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    }).observe(canvas);
    addEventListener('themechange', () => reduce && demo.frame(ctx, w, h, 0, 0));
  });
})();
