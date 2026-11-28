import type { SamplePresetId } from '../types/printwell';

const cachedPresetDataUrls: Partial<Record<SamplePresetId, string>> = {};

function drawStudioBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, accentHex: string) {
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.35, 20, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, '#1D2231');
  bg.addColorStop(0.55, '#0D1018');
  bg.addColorStop(1, '#06070B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle colored key rim glow
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, w * 0.38);
  glow.addColorStop(0, accentHex);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Studio stone plinth
  const plinth = ctx.createLinearGradient(0, h * 0.72, 0, h);
  plinth.addColorStop(0, '#171B26');
  plinth.addColorStop(0.15, '#10131C');
  plinth.addColorStop(1, '#07080C');
  ctx.fillStyle = plinth;
  ctx.fillRect(0, h * 0.74, w, h * 0.26);

  // Subtle horizon line highlight
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.12, h * 0.74);
  ctx.lineTo(w * 0.88, h * 0.74);
  ctx.stroke();

  // Contact shadow
  const shadow = ctx.createRadialGradient(w * 0.5, h * 0.79, 8, w * 0.5, h * 0.79, w * 0.28);
  shadow.addColorStop(0, 'rgba(0,0,0,0.82)');
  shadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.79, w * 0.28, h * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPerfume(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawStudioBackdrop(ctx, w, h, 'rgba(212, 175, 55, 0.22)');

  // Heavy glass bottle base
  const bx = w * 0.34;
  const by = h * 0.34;
  const bw = w * 0.32;
  const bh = h * 0.44;

  // Outer crystal glass body
  const glass = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
  glass.addColorStop(0, 'rgba(243, 229, 171, 0.42)');
  glass.addColorStop(0.28, 'rgba(196, 138, 42, 0.78)');
  glass.addColorStop(0.65, 'rgba(130, 74, 18, 0.88)');
  glass.addColorStop(1, 'rgba(243, 229, 171, 0.32)');
  drawRoundedRect(ctx, bx, by, bw, bh, 18);
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(243, 229, 171, 0.55)';
  ctx.stroke();

  // Inner thick glass bottom refraction
  const baseGlass = ctx.createLinearGradient(bx, by + bh - 48, bx, by + bh);
  baseGlass.addColorStop(0, 'rgba(255, 240, 195, 0.12)');
  baseGlass.addColorStop(1, 'rgba(255, 245, 220, 0.45)');
  drawRoundedRect(ctx, bx + 6, by + bh - 44, bw - 12, 38, 12);
  ctx.fillStyle = baseGlass;
  ctx.fill();

  // Specular vertical highlight on left facet
  ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
  ctx.fillRect(bx + 18, by + 18, 16, bh - 46);

  // Obsidian minimalist center label with gold hairline
  const lx = bx + bw * 0.14;
  const ly = by + bh * 0.26;
  const lw = bw * 0.72;
  const lh = bh * 0.42;
  ctx.fillStyle = '#0B0D14';
  ctx.fillRect(lx, ly, lw, lh);
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(lx + 4, ly + 4, lw - 8, lh - 8);

  ctx.fillStyle = '#F3E5AB';
  ctx.font = '600 18px Manrope, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OUD NOIR', w * 0.5, ly + lh * 0.46);
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '500 10px Manrope, sans-serif';
  ctx.fillText('EXTRAIT DE PARFUM · 100 ML', w * 0.5, ly + lh * 0.72);

  // Gold metallic collar
  const neckW = bw * 0.28;
  const neckGrad = ctx.createLinearGradient(w * 0.5 - neckW / 2, 0, w * 0.5 + neckW / 2, 0);
  neckGrad.addColorStop(0, '#9E7B1C');
  neckGrad.addColorStop(0.45, '#F3E5AB');
  neckGrad.addColorStop(1, '#8C6A12');
  ctx.fillStyle = neckGrad;
  ctx.fillRect(w * 0.5 - neckW / 2, by - 26, neckW, 28);

  // Sculpted obsidian cap
  const capW = bw * 0.42;
  const capH = 74;
  const capGrad = ctx.createLinearGradient(w * 0.5 - capW / 2, 0, w * 0.5 + capW / 2, 0);
  capGrad.addColorStop(0, '#1D2230');
  capGrad.addColorStop(0.32, '#343B4E');
  capGrad.addColorStop(0.65, '#0E1017');
  capGrad.addColorStop(1, '#1A1F2C');
  drawRoundedRect(ctx, w * 0.5 - capW / 2, by - 26 - capH, capW, capH, 6);
  ctx.fillStyle = capGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawChocolate(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawStudioBackdrop(ctx, w, h, 'rgba(180, 120, 50, 0.24)');

  // Artisan dark chocolate bar leaning at slight angle
  ctx.save();
  ctx.translate(w * 0.5, h * 0.48);
  ctx.rotate(-0.08);

  const barW = 240;
  const barH = 310;
  const grad = ctx.createLinearGradient(-barW / 2, -barH / 2, barW / 2, barH / 2);
  grad.addColorStop(0, '#4E2C1B');
  grad.addColorStop(0.5, '#331A0F');
  grad.addColorStop(1, '#200E07');

  drawRoundedRect(ctx, -barW / 2, -barH / 2, barW, barH, 10);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Molded chocolate squares (3x4)
  const cols = 3;
  const rows = 4;
  const pad = 16;
  const sqW = (barW - pad * 2 - (cols - 1) * 8) / cols;
  const sqH = (barH - pad * 2 - (rows - 1) * 8) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sx = -barW / 2 + pad + c * (sqW + 8);
      const sy = -barH / 2 + pad + r * (sqH + 8);
      const cellGrad = ctx.createLinearGradient(sx, sy, sx + sqW, sy + sqH);
      cellGrad.addColorStop(0, '#5A3422');
      cellGrad.addColorStop(1, '#29130A');
      drawRoundedRect(ctx, sx, sy, sqW, sqH, 4);
      ctx.fillStyle = cellGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 175, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Gold foil bottom wrapper sleeve
  const foilGrad = ctx.createLinearGradient(-barW / 2, 20, barW / 2, barH / 2);
  foilGrad.addColorStop(0, '#B98E23');
  foilGrad.addColorStop(0.45, '#F3E5AB');
  foilGrad.addColorStop(0.7, '#D4AF37');
  foilGrad.addColorStop(1, '#8A6714');
  ctx.fillStyle = foilGrad;
  ctx.fillRect(-barW / 2 - 2, 42, barW + 4, 114);

  // Obsidian band over foil
  ctx.fillStyle = '#0C0F17';
  ctx.fillRect(-barW / 2 - 2, 68, barW + 4, 62);
  ctx.fillStyle = '#F3E5AB';
  ctx.font = '700 17px Manrope, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GRAND CRU 78%', 0, 98);
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '500 10px Manrope, sans-serif';
  ctx.fillText('SINGLE ORIGIN ARTISAN CACAO', 0, 116);

  // Gold leaf flecks on upper squares
  ctx.fillStyle = '#F3E5AB';
  ctx.fillRect(-48, -95, 11, 7);
  ctx.fillRect(36, -32, 9, 6);
  ctx.fillRect(-10, -18, 8, 5);
  ctx.restore();
}

function drawCoffee(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawStudioBackdrop(ctx, w, h, 'rgba(29, 99, 255, 0.22)');

  // Matte obsidian stand-up specialty coffee bag
  const px = w * 0.28;
  const py = h * 0.18;
  const pw = w * 0.44;
  const ph = h * 0.6;

  ctx.beginPath();
  ctx.moveTo(px + 20, py);
  ctx.lineTo(px + pw - 20, py);
  ctx.lineTo(px + pw, py + ph - 18);
  ctx.quadraticCurveTo(px + pw, py + ph, px + pw - 18, py + ph);
  ctx.lineTo(px + 18, py + ph);
  ctx.quadraticCurveTo(px, py + ph, px, py + ph - 18);
  ctx.closePath();

  const bagGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
  bagGrad.addColorStop(0, '#232836');
  bagGrad.addColorStop(0.45, '#12151E');
  bagGrad.addColorStop(1, '#0B0D14');
  ctx.fillStyle = bagGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Top zip seal crease
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.beginPath();
  ctx.moveTo(px + 16, py + 34);
  ctx.lineTo(px + pw - 16, py + 34);
  ctx.stroke();

  // Degassing valve circle
  ctx.beginPath();
  ctx.arc(w * 0.5, py + 76, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#090B10';
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
  ctx.stroke();

  // Warm cream architectural coffee label
  const lx = px + 36;
  const ly = py + 114;
  const lw = pw - 72;
  const lh = ph * 0.54;
  drawRoundedRect(ctx, lx, ly, lw, lh, 6);
  ctx.fillStyle = '#F3EFE6';
  ctx.fill();

  // Champagne gold accent rule inside label
  ctx.fillStyle = '#D4AF37';
  ctx.fillRect(lx + 24, ly + 28, lw - 48, 3);

  ctx.fillStyle = '#11141E';
  ctx.font = '800 22px Manrope, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ETHIOPIA', w * 0.5, ly + 72);
  ctx.fillText('RESERVE', w * 0.5, ly + 98);

  ctx.fillStyle = '#4B5563';
  ctx.font = '600 11px Manrope, sans-serif';
  ctx.fillText('WHOLE BEAN · 250G · LIGHT ROAST', w * 0.5, ly + 132);
  ctx.fillStyle = '#1D63FF';
  ctx.font = '700 10px Manrope, sans-serif';
  ctx.fillText('BERGAMOT · JASMINE · HONEY', w * 0.5, ly + 158);
}

function drawWatch(ctx: CanvasRenderingContext2D, w: number, h: number) {
  drawStudioBackdrop(ctx, w, h, 'rgba(212, 175, 55, 0.24)');

  const cx = w * 0.5;
  const cy = h * 0.48;

  // Leather watch strap top & bottom
  const strapGrad = ctx.createLinearGradient(cx - 46, 0, cx + 46, 0);
  strapGrad.addColorStop(0, '#0E1016');
  strapGrad.addColorStop(0.5, '#252A38');
  strapGrad.addColorStop(1, '#0C0E14');
  ctx.fillStyle = strapGrad;
  drawRoundedRect(ctx, cx - 44, cy - 190, 88, 380, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Outer brushed gold bezel
  const bezelGrad = ctx.createLinearGradient(cx - 105, cy - 105, cx + 105, cy + 105);
  bezelGrad.addColorStop(0, '#F3E5AB');
  bezelGrad.addColorStop(0.45, '#D4AF37');
  bezelGrad.addColorStop(0.8, '#8E6C18');
  bezelGrad.addColorStop(1, '#F3E5AB');
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.fillStyle = bezelGrad;
  ctx.fill();

  // Crown & pushers
  ctx.fillStyle = '#D4AF37';
  drawRoundedRect(ctx, cx + 98, cy - 12, 16, 24, 4);
  ctx.fill();
  drawRoundedRect(ctx, cx + 92, cy - 48, 12, 16, 3);
  ctx.fill();
  drawRoundedRect(ctx, cx + 92, cy + 32, 12, 16, 3);
  ctx.fill();

  // Deep obsidian sunburst dial
  const dialGrad = ctx.createRadialGradient(cx - 20, cy - 25, 10, cx, cy, 88);
  dialGrad.addColorStop(0, '#1B2338');
  dialGrad.addColorStop(0.7, '#0A0D16');
  dialGrad.addColorStop(1, '#05070B');
  ctx.beginPath();
  ctx.arc(cx, cy, 88, 0, Math.PI * 2);
  ctx.fillStyle = dialGrad;
  ctx.fill();

  // Hour markers
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = i % 3 === 0 ? '#F3E5AB' : 'rgba(243, 229, 171, 0.65)';
    ctx.fillRect(-1.5, -80, 3, i % 3 === 0 ? 15 : 9);
    ctx.restore();
  }

  // Sub-dial rings
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy + 34, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Watch hands (classic 10:10 luxury pose)
  ctx.strokeStyle = '#F3E5AB';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 42, cy - 28);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + 54, cy - 36);
  ctx.stroke();

  ctx.strokeStyle = '#1D63FF';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 16);
  ctx.lineTo(cx + 12, cy - 66);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#F3E5AB';
  ctx.fill();
}

export function renderSampleProductImage(presetId: SamplePresetId): string {
  const existing = cachedPresetDataUrls[presetId];
  if (existing) {
    return existing;
  }

  if (typeof document === 'undefined') {
    return '';
  }

  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return '';
  }

  switch (presetId) {
    case 'perfume':
      drawPerfume(ctx, canvas.width, canvas.height);
      break;
    case 'chocolate':
      drawChocolate(ctx, canvas.width, canvas.height);
      break;
    case 'coffee':
      drawCoffee(ctx, canvas.width, canvas.height);
      break;
    case 'watch':
      drawWatch(ctx, canvas.width, canvas.height);
      break;
  }

  const dataUrl = canvas.toDataURL('image/png');
  cachedPresetDataUrls[presetId] = dataUrl;
  return dataUrl;
}
