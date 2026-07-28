import { useEffect, useRef } from 'react';

/**
 * QuantumField — multi-layered background animation:
 *  Layer 0: Plasma aurora blobs
 *  Layer 1: Hex-tile grid with shimmer wave
 *  Layer 2: Dynamic neural lattice (moving nodes + gradient edges)
 *  Layer 3: Data-packet sparks with glowing trails
 *  Layer 4: Pulsing node halos
 *  Layer 5: Mouse-interactive vortex rings + crosshair
 *  Layer 6: Slow scan beam sweep
 */
export default function CircuitCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, raf;
    let nodes = [], edges = [], sparks = [], blobs = [], hexes = [];
    let tick = 0;

    /* ── Resize ── */
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      build();
    }

    /* ── Build scene ── */
    function build() {
      /* Hex grid */
      hexes = [];
      const R = 46;
      const cols = Math.ceil(W / (R * 1.73)) + 2;
      const rows = Math.ceil(H / (R * 1.5)) + 2;
      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const xOff = row % 2 === 0 ? 0 : R * 0.865;
          hexes.push({
            x: col * R * 1.73 + xOff,
            y: row * R * 1.5,
            R,
            phase: Math.random() * Math.PI * 2,
            speed: 0.002 + Math.random() * 0.002,
          });
        }
      }

      /* Neural nodes */
      const count = Math.min(35, Math.floor((W * H) / 32000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * (W < 768 ? 0.04 : 0.04),
        vy: (Math.random() - 0.5) * (W < 768 ? 0.04 : 0.04),
        r: 1.2 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.008,
        color: Math.random() > 0.55 ? '#e63946' : Math.random() > 0.5 ? '#00b4ff' : '#00f5ff',
      }));

      /* Sparks */
      sparks = Array.from({ length: 15 }, () => null);

      /* Plasma blobs */
      blobs = Array.from({ length: 2 }, (_, i) => ({
        x: (i / 2) * W + W / 4,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * (W < 768 ? 0.01 : 0.03),
        vy: (Math.random() - 0.5) * (W < 768 ? 0.01 : 0.03),
        r: 150 + Math.random() * 150,
        hue: [220, 180][i],
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function spawnSpark() {
      if (edges.length === 0) return null;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      return {
        edge,
        t: 0,
        speed: 0.003 + Math.random() * 0.006,
        r: 1.2 + Math.random() * 1.8,
        color: Math.random() > 0.5 ? '#e63946' : '#00b4ff',
        trail: [],
      };
    }

    /* ── Draw hex ── */
    function drawHex(x, y, R) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + R * Math.cos(a);
        const py = y + R * Math.sin(a);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    /* ── hex→rgba ── */
    function hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r},${g},${b},${Math.min(1, Math.max(0, alpha)).toFixed(3)})`;
    }

    /* ── Main draw loop ── */
    function draw() {
      tick++;
      ctx.clearRect(0, 0, W, H);

      /* ─── Layer 0: Plasma blobs ─── */
      blobs.forEach(b => {
        b.x += b.vx; b.y += b.vy; b.phase += 0.007;
        if (b.x < -b.r) b.x = W + b.r;
        if (b.x > W + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = H + b.r;
        if (b.y > H + b.r) b.y = -b.r;
        const pulse = 1 + 0.15 * Math.sin(b.phase);
        const gr = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * pulse);
        gr.addColorStop(0, `hsla(${b.hue},85%,50%,0.012)`);
        gr.addColorStop(0.5, `hsla(${b.hue},75%,38%,0.005)`);
        gr.addColorStop(1, `hsla(${b.hue},65%,28%,0)`);
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      });

      /* ─── Layer 1: Hex grid shimmer ─── */
      hexes.forEach(h => {
        h.phase += h.speed;
        const glow = (Math.sin(h.phase) + 1) / 2;
        const alpha = 0.02 + glow * 0.055;
        ctx.strokeStyle = `rgba(0,180,255,${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.5;
        drawHex(h.x, h.y, h.R - 2);
        ctx.stroke();
        if (glow > 0.82) {
          ctx.fillStyle = `rgba(0,245,255,${(glow * 0.32).toFixed(3)})`;
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            ctx.beginPath();
            ctx.arc(h.x + (h.R - 2) * Math.cos(a), h.y + (h.R - 2) * Math.sin(a), 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      /* ─── Move nodes ─── */
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.phase += n.speed;
        if (n.x < 0) { n.x = 0; n.vx *= -1; }
        if (n.x > W) { n.x = W; n.vx *= -1; }
        if (n.y < 0) { n.y = 0; n.vy *= -1; }
        if (n.y > H) { n.y = H; n.vy *= -1; }
      });

      /* ─── Layer 2: Neural edges (rebuilt every frame) ─── */
      const MAX_DIST = 180;
      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * 0.25;
            const pulse = 0.4 + 0.6 * Math.sin(tick * 0.009 + i * 0.3 + j * 0.17);
            const a = alpha * pulse;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = hexToRgba(nodes[i].color, a);
            ctx.lineWidth = 0.3 + pulse * 0.5;
            ctx.stroke();
            edges.push({ a: i, b: j });
          }
        }
      }

      /* ─── Layer 3: Sparks with trails ─── */
      sparks.forEach((s, idx) => {
        if (!s) { if (Math.random() < 0.025 && edges.length) sparks[idx] = spawnSpark(); return; }
        if (!edges.length || s.edge.a >= nodes.length || s.edge.b >= nodes.length) {
          sparks[idx] = null; return;
        }
        s.t += s.speed;
        if (s.t > 1) { sparks[idx] = spawnSpark(); return; }
        const na = nodes[s.edge.a], nb = nodes[s.edge.b];
        const px = na.x + (nb.x - na.x) * s.t;
        const py = na.y + (nb.y - na.y) * s.t;
        s.trail.push({ x: px, y: py });
        if (s.trail.length > 10) s.trail.shift();
        s.trail.forEach((pt, ti) => {
          const tAlpha = (ti / s.trail.length) * 0.4;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, s.r * (ti / s.trail.length), 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(s.color, tAlpha);
          ctx.fill();
        });
        const gr = ctx.createRadialGradient(px, py, 0, px, py, s.r * 4);
        gr.addColorStop(0, hexToRgba(s.color, 0.75));
        gr.addColorStop(1, hexToRgba(s.color, 0));
        ctx.beginPath();
        ctx.arc(px, py, s.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();
      });

      /* ─── Layer 4: Nodes ─── */
      nodes.forEach(n => {
        const pulse = 0.6 + 0.4 * Math.sin(n.phase);
        const r = n.r * pulse;
        const gr = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 6);
        gr.addColorStop(0, hexToRgba(n.color, 0.22 * pulse));
        gr.addColorStop(1, hexToRgba(n.color, 0));
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 6, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 2.2, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(n.color, 0.18 * pulse);
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(n.color, 0.75);
        ctx.fill();
      });

      /* ─── Layer 5: Mouse vortex ─── */
      const mx = mouseRef.current.x, my = mouseRef.current.y;
      if (mx > 0) {
        for (let i = 3; i >= 1; i--) {
          ctx.beginPath();
          ctx.arc(mx, my, 55 + i * 40, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,180,255,${(0.03 * i).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([8 * i, 14]);
          ctx.lineDashOffset = -(tick * 0.04 * i * 10);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        const ch = 13;
        ctx.strokeStyle = 'rgba(0,245,255,0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mx - ch, my); ctx.lineTo(mx + ch, my);
        ctx.moveTo(mx, my - ch); ctx.lineTo(mx, my + ch);
        ctx.stroke();
      }

      /* ─── Layer 6: Scan beam ─── */
      const beamX = (tick * 0.55) % (W + 200) - 100;
      const beamGr = ctx.createLinearGradient(beamX - 70, 0, beamX + 70, 0);
      beamGr.addColorStop(0, 'rgba(0,180,255,0)');
      beamGr.addColorStop(0.5, 'rgba(0,180,255,0.009)');
      beamGr.addColorStop(1, 'rgba(0,180,255,0)');
      ctx.fillStyle = beamGr;
      ctx.fillRect(beamX - 70, 0, 140, H);

      raf = requestAnimationFrame(draw);
    }

    /* ── Events ── */
    function onMouse(e) { mouseRef.current = { x: e.clientX, y: e.clientY }; }
    function onMouseOut() { mouseRef.current = { x: -9999, y: -9999 }; }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('mouseout', onMouseOut);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  return <canvas id="circuit-canvas" ref={canvasRef} />;
}
