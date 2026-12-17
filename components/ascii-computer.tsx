'use client';
import { useEffect, useRef } from 'react';

/*
 * Draws a desktop computer onto a hidden canvas every frame, then converts it to ASCII:
 * each character cell samples the brightness of the image underneath it.
 * The screen "types" code, a scanline sweeps over it and the cursor blinks.
 */

const COLS = 92;
const CHAR_ASPECT = 0.6;              // monospace glyph width / height
const VW = 600;                       // virtual image size (square pixels)
const VH = 560;
const ROWS = Math.round(VH / ((VW / COLS) / CHAR_ASPECT));
const RAMP = ' .:-=+*#%@';            // light → dark (dense chars read as dark on a light page)

// Screen rectangle in virtual pixels.
const SCREEN = { x: 84, y: 62, w: 432, h: 270 };

// Code lines: [indent, length] in "character" units of the virtual screen.
const CODE: [number, number][] = [
  [0, 14], [1, 22], [1, 18], [2, 26], [2, 12], [1, 6], [0, 0],
  [0, 20], [1, 28], [2, 16], [2, 22], [1, 10], [0, 4], [0, 0], [0, 24],
];
const TOTAL = CODE.reduce((n, [, len]) => n + len + 2, 0);

function drawScene(ctx: CanvasRenderingContext2D, t: number, still: boolean) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, VW, VH);

  // Monitor body and bezel
  ctx.fillStyle = '#2a2a2c';
  roundRect(ctx, 60, 40, 480, 316, 18);
  ctx.fill();

  // Screen with a soft vertical gradient
  const g = ctx.createLinearGradient(0, SCREEN.y, 0, SCREEN.y + SCREEN.h);
  g.addColorStop(0, '#3c3c40');
  g.addColorStop(1, '#2c2c30');
  ctx.fillStyle = g;
  ctx.fillRect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h);

  // Typed code
  const unit = 11;
  const lineH = 17;
  const cycle = TOTAL + 40;
  let budget = still ? TOTAL : Math.floor((t * 22) % cycle);
  let cursor: [number, number] | null = null;
  ctx.fillStyle = '#e6e6e6';
  CODE.forEach(([indent, len], i) => {
    const y = SCREEN.y + 18 + i * lineH;
    const x = SCREEN.x + 22 + indent * 2 * unit;
    const shown = Math.max(0, Math.min(len, budget));
    if (shown > 0) ctx.fillRect(x, y, shown * unit * 0.62, 7);
    if (budget >= 0 && budget <= len && !cursor) cursor = [x + shown * unit * 0.62 + 4, y];
    budget -= len + 2;
  });
  if (!cursor) cursor = [SCREEN.x + 22, SCREEN.y + 18 + CODE.length * lineH];
  if (still || Math.floor(t * 2) % 2 === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cursor[0], cursor[1] - 3, 9, 13);
  }

  // Scanline sweeping down the screen
  if (!still) {
    const sy = SCREEN.y + ((t * 60) % (SCREEN.h + 60)) - 30;
    const sg = ctx.createLinearGradient(0, sy - 26, 0, sy + 26);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(255,255,255,0.28)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.beginPath();
    ctx.rect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h);
    ctx.clip();
    ctx.fillStyle = sg;
    ctx.fillRect(SCREEN.x, sy - 26, SCREEN.w, 52);
    ctx.restore();
  }

  // Glass reflection
  ctx.save();
  ctx.beginPath();
  ctx.rect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.beginPath();
  ctx.moveTo(SCREEN.x + 250, SCREEN.y);
  ctx.lineTo(SCREEN.x + 330, SCREEN.y);
  ctx.lineTo(SCREEN.x + 170, SCREEN.y + SCREEN.h);
  ctx.lineTo(SCREEN.x + 90, SCREEN.y + SCREEN.h);
  ctx.fill();
  ctx.restore();

  // Stand and base
  ctx.fillStyle = '#6a6a6e';
  ctx.beginPath();
  ctx.moveTo(276, 356); ctx.lineTo(324, 356); ctx.lineTo(336, 432); ctx.lineTo(264, 432);
  ctx.fill();
  ctx.fillStyle = '#4a4a4e';
  roundRect(ctx, 196, 428, 208, 16, 8);
  ctx.fill();

  // Keyboard in perspective with key rows
  ctx.fillStyle = '#6e6e72';
  ctx.beginPath();
  ctx.moveTo(130, 474); ctx.lineTo(470, 474); ctx.lineTo(505, 540); ctx.lineTo(95, 540);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  for (let r = 1; r < 4; r++) {
    const y = 474 + r * 16.5;
    const inset = 35 * (1 - r / 4);
    ctx.beginPath(); ctx.moveTo(95 + inset, y); ctx.lineTo(505 - inset, y); ctx.stroke();
  }

  // Mouse
  ctx.fillStyle = '#4e4e52';
  ctx.beginPath();
  ctx.ellipse(548, 512, 16, 24, 0, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function AsciiComputer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const out = canvas.getContext('2d');
    const scene = document.createElement('canvas');
    scene.width = VW; scene.height = VH;
    const sctx = scene.getContext('2d');
    const small = document.createElement('canvas');
    small.width = COLS; small.height = ROWS;
    const smctx = small.getContext('2d', { willReadFrequently: true });
    if (!out || !sctx || !smctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue('--ascii-ink').trim() || '#9a9aa0';
    const accent = styles.getPropertyValue('--ascii-accent').trim() || '#2b59c3';

    let cellW = 0, cellH = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      out.setTransform(dpr, 0, 0, dpr, 0, 0);
      cellW = width / COLS;
      cellH = height / ROWS;
      out.font = `${(cellH * 0.92).toFixed(2)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      out.textBaseline = 'top';
    };
    resize();

    const screenCol0 = Math.floor(SCREEN.x / (VW / COLS));
    const screenCol1 = Math.ceil((SCREEN.x + SCREEN.w) / (VW / COLS));
    const screenRow0 = Math.floor(SCREEN.y / (VH / ROWS));
    const screenRow1 = Math.ceil((SCREEN.y + SCREEN.h) / (VH / ROWS));

    const render = (t: number) => {
      drawScene(sctx, t, still);
      smctx.drawImage(scene, 0, 0, COLS, ROWS);
      const px = smctx.getImageData(0, 0, COLS, ROWS).data;
      out.clearRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const i = (y * COLS + x) * 4;
          const lum = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) / 255;
          const onScreen = x > screenCol0 && x < screenCol1 - 1 && y > screenRow0 && y < screenRow1 - 1;
          // On the screen the image is read inverted, so the light code shows up as dense characters
          let level = onScreen
            ? Math.max(0, (lum - 0.16) / 0.84) * (RAMP.length - 1)
            : (1 - lum) * (RAMP.length - 1);
          if (level < 0.6) continue;
          // A slow shimmer so the drawing never feels completely static
          if (!still) level += Math.sin(x * 0.45 + y * 0.3 + t * 2.2) * 0.45;
          const ch = RAMP[Math.max(1, Math.min(RAMP.length - 1, Math.round(level)))];
          out.fillStyle = onScreen && lum > 0.45 ? accent : ink;
          out.fillText(ch, x * cellW, y * cellH);
        }
      }
    };

    let raf = 0, last = 0, visible = true;
    const start = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 50) return;   // ~20 fps is plenty for ASCII
      last = now;
      render((now - start) / 1000);
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(wrap);
    const ro = new ResizeObserver(() => { resize(); if (still) render(0); });
    ro.observe(wrap);

    // Gentle parallax that follows the pointer
    const onMove = (e: PointerEvent) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * -14;
      const dy = (e.clientY / window.innerHeight - 0.5) * -10;
      wrap.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };

    render(0);
    if (!still) {
      raf = requestAnimationFrame(loop);
      window.addEventListener('pointermove', onMove, { passive: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <div className="ascii-art" ref={wrapRef} aria-hidden="true"><canvas ref={canvasRef}/></div>;
}
