// HomeLedger charts — small hand-rolled SVG builders, no library.
// Every chart is pure SVG strings, so the site stays fast and offline.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcSegment(cx, cy, r, startAngle, endAngle, sweep) {
  const [ex, ey] = polar(cx, cy, r, endAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `A ${r} ${r} 0 ${large} ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const [sx, sy] = polar(cx, cy, r, startAngle);
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} ${arcSegment(cx, cy, r, startAngle, endAngle, 1)}`;
}

// Donut of spending by category. slices: [{label, value, color}]
export function donutChart(slices, size = 220) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rInner = size / 2 - 34;
  let angle = 0;
  let parts = '';
  for (const s of slices) {
    const frac = s.value / total;
    const sweep = frac * 360;
    if (sweep <= 0) continue;
    const gap = 1.5;
    const a0 = angle + gap / 2;
    const a1 = angle + sweep - gap / 2;
    // One closed ring segment: outer arc out, line in, inner arc back, close.
    const [ox, oy] = polar(cx, cy, rOuter, a0).map((v) => v.toFixed(2));
    const [ix, iy] = polar(cx, cy, rInner, a1).map((v) => v.toFixed(2));
    const d = `M ${ox} ${oy} ${arcSegment(cx, cy, rOuter, a0, Math.max(a1, a0 + 0.5), 1)} L ${ix} ${iy} ${arcSegment(cx, cy, rInner, a1, a0, 0)} Z`;
    parts += `<path d="${d}" fill="${s.color}"><title>${s.label}: $${s.value.toFixed(2)}</title></path>`;
    angle += sweep;
  }
  const hole = `<circle cx="${cx}" cy="${cy}" r="${rInner - 2}" fill="#fffdf7"/>`;
  const label = `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" fill="#6b655a" font-family="Georgia, serif">Spent in Nov</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="22" font-weight="700" fill="#1f2a1e" font-family="Georgia, serif">$${Math.round(total).toLocaleString('en-US')}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${parts}${hole}${label}</svg>`;
}

// Grouped bars: income (green) vs spent (terracotta) per month.
export function monthBars(months, width = 560, height = 220) {
  const padL = 46;
  const padB = 28;
  const padT = 12;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / months.length;
  const barW = Math.min(26, (slot - 14) / 2);
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const y = padT + (plotH * g) / 4;
    const val = Math.round(max * (1 - g / 4));
    grid += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="#e7dfcf" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#8a8272">$${(val / 1000).toFixed(0)}k</text>`;
  }
  let bars = '';
  months.forEach((m, i) => {
    const x0 = padL + i * slot + (slot - barW * 2 - 4) / 2;
    const hI = (m.income / max) * plotH;
    const hS = (m.spent / max) * plotH;
    bars += `<rect x="${x0.toFixed(1)}" y="${(padT + plotH - hI).toFixed(1)}" width="${barW}" height="${hI.toFixed(1)}" rx="3" fill="#1e5b3c"><title>${m.month} income $${m.income.toLocaleString('en-US')}</title></rect>`
      + `<rect x="${(x0 + barW + 4).toFixed(1)}" y="${(padT + plotH - hS).toFixed(1)}" width="${barW}" height="${hS.toFixed(1)}" rx="3" fill="#c96f3b"><title>${m.month} spent $${m.spent.toLocaleString('en-US')}</title></rect>`
      + `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#5c5546">${m.month}</text>`;
  });
  const legend = `<g font-size="12" fill="#5c5546"><rect x="${padL}" y="0" width="10" height="10" rx="2" fill="#1e5b3c"/><text x="${padL + 15}" y="10">Income</text><rect x="${padL + 82}" y="0" width="10" height="10" rx="2" fill="#c96f3b"/><text x="${padL + 97}" y="10">Spent</text></g>`;
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income versus spending, last six months">${legend}${grid}${bars}</svg>`;
}

// Progress ring for a savings goal. frac is 0..1.
export function goalRing(frac, size = 96, color = '#1e5b3c') {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 7;
  const circ = 2 * Math.PI * r;
  const done = Math.max(0, Math.min(1, frac));
  const dash = (done * circ).toFixed(1);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${Math.round(done * 100)} percent of goal saved">`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eadfca" stroke-width="9"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`
    + `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="#1f2a1e" font-family="Georgia, serif">${Math.round(done * 100)}%</text></svg>`;
}

// Horizontal bar used for budget rows and category lists.
export function hbar(frac, color, width = 160, height = 8) {
  const done = Math.max(0, Math.min(1.15, frac));
  const w = Math.min(width, done * width);
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">`
    + `<rect x="0" y="0" width="${width}" height="${height}" rx="${height / 2}" fill="#eadfca"/>`
    + `<rect x="0" y="0" width="${w.toFixed(1)}" height="${height}" rx="${height / 2}" fill="${color}"/></svg>`;
}
