// Original line-art and HUD pieces for IRONLOG. All drawn here, no outside images.
const C = "#f2ede3", O = "#ff6a1f", M = "#8d939c";
const hatch = (id, col = C, gap = 5, op = 0.45) => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${col}" stroke-width="1" opacity="${op}"/></pattern>`;
const T = (x, y, s, a = "start", col = M, fs = 8) => `<text x="${x}" y="${y}" fill="${col}" font-family="Space Mono, monospace" font-size="${fs}" text-anchor="${a}" letter-spacing=".5" stroke="none">${s}</text>`;

// Blueprint of a loaded rack: the hero piece.
export const RACK = `<svg class="rack" viewBox="0 0 320 340" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<defs>${hatch("hR", C, 4, .5)}${hatch("hO", O, 3.5, .9)}</defs>
<g opacity=".95">
  <path d="M70 30v280M84 30v280M236 30v280M250 30v280"/>
  <path d="M70 30h180M70 44h180M70 296h180M70 310h180" />
  <path d="M84 44l152 252M236 44L84 296" stroke="${M}" stroke-width=".6" stroke-dasharray="3 5"/>
  ${Array.from({ length: 17 }, (_, i) => `<circle cx="77" cy="${60 + i * 14}" r="1.6"/><circle cx="243" cy="${60 + i * 14}" r="1.6"/>`).join("")}
  <path d="M84 130h14v10h-6M236 130h-14v10h6" stroke="${O}" stroke-width="2"/>
  <path d="M84 228h22M236 228h-22" stroke-width="2.4"/>
  <path d="M58 310h204M58 316h204" stroke="${M}"/>
</g>
<g class="bar">
  <path d="M14 130h292" stroke-width="3"/>
  <rect x="24" y="96" width="14" height="68" rx="2" fill="url(#hO)" stroke="${O}" stroke-width="2"/>
  <rect x="40" y="104" width="10" height="52" rx="2" fill="url(#hR)"/>
  <rect x="52" y="116" width="6" height="28" rx="1"/>
  <rect x="282" y="96" width="14" height="68" rx="2" fill="url(#hO)" stroke="${O}" stroke-width="2"/>
  <rect x="270" y="104" width="10" height="52" rx="2" fill="url(#hR)"/>
  <rect x="262" y="116" width="6" height="28" rx="1"/>
  <path d="M8 126v8M312 126v8" stroke-width="2"/>
</g>
<g stroke="${M}" stroke-width=".8">
  <path d="M60 30H34M60 310H34M40 30v280M36 34l4-4 4 4M36 306l4 4 4-4"/>
  <path d="M24 82v-10M296 82v-10M24 76h272"/>
  <path d="M100 160l40 26M220 160l-34 26"/>
</g>
${T(46, 176, "2.10 m", "start", M, 7.5).replace("<text", '<text transform="rotate(-90 46 176)"')}
${T(160, 70, "BAR 2.2 m / 20 kg", "middle", M, 7.5)}
${T(146, 196, "SAFETY", "end", M, 7)}${T(176, 196, "J-HOOK", "start", O, 7)}
${T(160, 330, "RACK-01 · SIDE ELEVATION · 1:20", "middle", M, 7)}
<circle cx="160" cy="130" r="9" stroke="${O}"/><path d="M160 116v-6M160 144v6M146 130h-6M174 130h6" stroke="${O}"/>
</svg>`;

// Small engraved gear studies for the armory grid.
export const GEAR = {
  plate: `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6"><defs>${hatch("hp1", C, 4, .35)}</defs>
    <circle cx="100" cy="100" r="78" fill="url(#hp1)"/><circle cx="100" cy="100" r="78"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="40" fill="#0d0f12"/><circle cx="100" cy="100" r="40"/><circle cx="100" cy="100" r="14" stroke="${O}" stroke-width="3"/>
    ${[0, 90, 180, 270].map((a) => `<path d="M100 36v12" transform="rotate(${a} 100 100)" stroke="${O}" stroke-width="3"/>`).join("")}
    <text x="100" y="78" fill="${C}" font-family="Anton, Impact, sans-serif" font-size="16" text-anchor="middle" stroke="none">20 KG</text>
    <text x="100" y="132" fill="${M}" font-family="Space Mono, monospace" font-size="8" text-anchor="middle" stroke="none">Ø 450 MM</text></svg>`,
  dumbbell: `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"><defs>${hatch("hd1", C, 4, .4)}${hatch("hd2", O, 3.5, .9)}</defs>
    <g transform="rotate(-24 100 100)"><path d="M62 100h76" stroke-width="7"/><path d="M62 100h76" stroke="#0d0f12" stroke-width="3"/>
    <rect x="28" y="62" width="18" height="76" rx="3" fill="url(#hd2)" stroke="${O}" stroke-width="2"/><rect x="46" y="70" width="14" height="60" rx="3" fill="url(#hd1)"/>
    <rect x="154" y="62" width="18" height="76" rx="3" fill="url(#hd2)" stroke="${O}" stroke-width="2"/><rect x="140" y="70" width="14" height="60" rx="3" fill="url(#hd1)"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${76 + i * 7} 96v8" stroke-width=".8"/>`).join("")}</g>
    <path d="M20 170h160" stroke="${M}" stroke-dasharray="2 4"/></svg>`,
  kettlebell: `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6"><defs>${hatch("hk1", C, 4, .4)}</defs>
    <path d="M68 92c0-30 14-50 32-50s32 20 32 50" stroke-width="10"/><path d="M68 92c0-30 14-50 32-50s32 20 32 50" stroke="#0d0f12" stroke-width="5"/>
    <path d="M50 120c0-24 20-36 50-36s50 12 50 36c0 34-20 52-50 52s-50-18-50-52z" fill="url(#hk1)"/>
    <path d="M50 120c0-24 20-36 50-36s50 12 50 36c0 34-20 52-50 52s-50-18-50-52z"/>
    <path d="M78 128h44M82 142h36" stroke="${O}" stroke-width="4"/><path d="M64 178h72" stroke="${M}"/></svg>`,
  bench: `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"><defs>${hatch("hb1", C, 4, .4)}</defs>
    <path d="M30 118l70-46 70 0v14l-68 0-70 46z" fill="url(#hb1)"/><path d="M30 118l70-46h70v14h-68l-72 46z"/>
    <path d="M60 112v52M150 86v78M84 164h-48M170 164h-40M60 132l90-30" />
    <circle cx="44" cy="164" r="6" stroke="${O}" stroke-width="2"/><path d="M110 60v-10h10" stroke="${O}" stroke-width="2"/>
    <text x="100" y="186" fill="${M}" font-family="Space Mono, monospace" font-size="8" text-anchor="middle" stroke="none">INCLINE 30°</text></svg>`,
  rope: `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C}" stroke-width="1.6" stroke-linecap="round">
    <path d="M44 40c-10 60 10 120 56 128s66-60 56-128" stroke-dasharray="1 4" stroke-width="2.4"/>
    <rect x="36" y="20" width="14" height="34" rx="6" stroke="${O}" stroke-width="2.4"/><rect x="150" y="20" width="14" height="34" rx="6" stroke="${O}" stroke-width="2.4"/>
    <path d="M100 100m-56 0a56 56 0 1 0 112 0" stroke="${M}" stroke-dasharray="3 6"/></svg>`,
};

export const barcode = (seed = 7, n = 34) => {
  let x = 0, s = seed, h = "";
  for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const w = 1 + (s % 3); if (i % 2 === 0) h += `<rect x="${x}" y="0" width="${w}" height="20"/>`; x += w + 1; }
  return `<svg class="barcode" viewBox="0 0 ${x} 20" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">${h}</svg>`;
};

// Mirror waveform of values (e.g. daily volume).
export function wave(vals) {
  const n = vals.length, mx = Math.max(1, ...vals), W = 280, H = 70, bw = W / n;
  return `<svg class="wave" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 ${H / 2}H${W}" stroke="${M}" stroke-width=".5" stroke-dasharray="2 3"/>
    ${vals.map((v, i) => { const h = v ? Math.max(4, (v / mx) * (H - 6)) : 2; return `<rect x="${(i * bw + 1).toFixed(1)}" y="${((H - h) / 2).toFixed(1)}" width="${Math.max(1, bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="${v ? (i === n - 1 ? O : C) : M}" opacity="${v ? 1 : .4}" style="animation-delay:${(i * 0.03).toFixed(2)}s"/>`; }).join("")}
  </svg>`;
}

// Orbit ring drawn around the hero disc.
export const ORBIT = `<svg class="orbit" viewBox="0 0 400 400" aria-hidden="true" fill="none"><ellipse cx="200" cy="200" rx="196" ry="70" stroke="${C}" stroke-opacity=".35" stroke-dasharray="2 6" transform="rotate(-18 200 200)"/><circle cx="14" cy="260" r="5" fill="${O}"/><circle cx="200" cy="200" r="198" stroke="${C}" stroke-opacity=".12"/></svg>`;
