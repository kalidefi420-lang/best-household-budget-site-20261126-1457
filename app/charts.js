// Canvas charts, drawn with no library: a spending donut and an income-vs-spending
// bar chart. Both read their numbers from the store, so they always match the page.

import { budgetRows } from './store.js';

function setupCanvas(canvas, cssWidth, cssHeight) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  canvas.style.aspectRatio = `${cssWidth} / ${cssHeight}`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return ctx;
}

export function drawDonut(canvas) {
  if (!canvas) return;
  const rows = budgetRows().filter((r) => r.id !== 'savings' && r.spent > 0);
  const total = rows.reduce((s, r) => s + r.spent, 0);
  const w = canvas.clientWidth || 460;
  const h = 300;
  const ctx = setupCanvas(canvas, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const radius = 108;
  const inner = 66;
  let angle = -Math.PI / 2;
  for (const row of rows) {
    const slice = (row.spent / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = row.color;
    ctx.fill();
    angle += slice;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.fillStyle = '#0c3a37';
  ctx.font = '800 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#6b7a76';
  ctx.font = '13px -apple-system, sans-serif';
  ctx.fillText('spent in November', cx, cy + 20);
}

export function drawTrend(canvas, months) {
  if (!canvas) return;
  const w = canvas.clientWidth || 640;
  const h = 300;
  const ctx = setupCanvas(canvas, w, h);
  const max = Math.max(...months.flatMap((m) => [m.income, m.spending])) * 1.1;
  const padL = 52;
  const padB = 30;
  const padT = 14;
  const plotW = w - padL - 16;
  const plotH = h - padB - padT;
  const groupW = plotW / months.length;
  const barW = Math.min(26, (groupW - 18) / 2);

  ctx.strokeStyle = '#e3ddd0';
  ctx.fillStyle = '#6b7a76';
  ctx.font = '12px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const y = padT + plotH - (v / max) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 16, y);
    ctx.stroke();
    ctx.fillText('$' + Math.round(v).toLocaleString('en-US'), padL - 8, y + 4);
  }

  ctx.textAlign = 'center';
  months.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = (m.income / max) * plotH;
    const sh = (m.spending / max) * plotH;
    ctx.fillStyle = '#2e7d5b';
    ctx.fillRect(gx - barW - 2, padT + plotH - ih, barW, ih);
    ctx.fillStyle = '#c65b4e';
    ctx.fillRect(gx + 2, padT + plotH - sh, barW, sh);
    ctx.fillStyle = '#22302e';
    ctx.fillText(m.month, gx, h - 8);
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillRect(padL, 0, 10, 10);
  ctx.fillStyle = '#22302e';
  ctx.fillText('Income', padL + 14, 10);
  ctx.fillStyle = '#c65b4e';
  ctx.fillRect(padL + 90, 0, 10, 10);
  ctx.fillStyle = '#22302e';
  ctx.fillText('Spending', padL + 104, 10);
}
