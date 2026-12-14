// موتیف‌های گرافیکی مشترک کانسپت‌ها (همه برداری، هم‌خانواده با آرک/جرقهٔ لوگو)
import { C } from './core.mjs';

// شبکهٔ نقطه‌ای
export const dots = (id, x, y, w, h, step, r, color, op = 1) =>
  `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="${step / 2}" cy="${step / 2}" r="${r}" fill="${color}"/></pattern>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"${op === 1 ? '' : ` opacity="${op}"`}/>`;

// مسیر مدار چاپی: خط + پد انتهایی
export const trace = (pts, color, sw = 0.5, node = 1.3, fill = '#fff') => {
  const d = 'M' + pts.map((p) => p.join(' ')).join('L');
  const [ex, ey] = pts[pts.length - 1];
  const [sx, sy] = pts[0];
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<circle cx="${ex}" cy="${ey}" r="${node}" fill="${fill}" stroke="${color}" stroke-width="${sw}"/>` +
    `<circle cx="${sx}" cy="${sy}" r="${(sw * 1.15).toFixed(2)}" fill="${color}"/>`;
};

// چندضلعی (پرتو / نوار)
export const poly = (pts, color, op = 1) =>
  `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${color}"${op === 1 ? '' : ` opacity="${op}"`}/>`;

// قاب خطی
export const frame = (x, y, w, h, color, sw = 0.3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;

// آرک پیکسلی: ربع‌دایره‌ای از مربع‌های ماژولار. (cx,cy) گوشهٔ پایین-چپ است؛ dir=1 به راست، dir=-1 به چپ.
export function pixelArc(cx, cy, R, cell, cols = [C.navy, C.gold, C.teal], bands = 3, gap = 0.22, dir = 1) {
  let out = '';
  const n = Math.ceil(R / cell);
  const s = cell * (1 - gap);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const d = Math.hypot((i + 0.5) * cell, (j + 0.5) * cell);
      const b = Math.floor((R - d) / cell);
      if (b < 0 || b >= bands) continue;
      if (b === bands - 1 && (i + j) % 2) continue; // نوار درونی تنک‌تر
      const x = dir === 1 ? cx + i * cell + (cell - s) / 2 : cx - (i + 1) * cell + (cell - s) / 2;
      const y = cy - (j + 1) * cell + (cell - s) / 2;
      out += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${s.toFixed(2)}" height="${s.toFixed(2)}" fill="${cols[b % cols.length]}"/>`;
    }
  }
  return out;
}
