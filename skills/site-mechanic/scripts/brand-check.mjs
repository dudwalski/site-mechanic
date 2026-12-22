#!/usr/bin/env node
// Brand check: compares colours and fonts used in source files with a brand file.
// No dependencies. Output is a list of LEADS – roles, proportions and images need eyes (references/brand.md).
//   node <skill-path>/scripts/brand-check.mjs <brand-file.md|json|css> <file|dir> [--json]
//   node <skill-path>/scripts/brand-check.mjs --extract <file|dir> [--json]      # draft material, no brand file
// Exit 0 – done, 2 – bad arguments or no colours and fonts found in the brand file.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const extract = args.includes('--extract');
const paths = args.filter(a => !a.startsWith('--'));
if (args.includes('--help') || paths.length !== (extract ? 1 : 2)) {
  console.log('Usage: brand-check.mjs <brand-file> <file|dir> [--json]\n       brand-check.mjs --extract <file|dir> [--json]');
  process.exit(args.includes('--help') ? 0 : 2);
}
for (const p of paths) if (!existsSync(p)) { console.error(`Not found: ${p}`); process.exit(2); }
const brandFile = extract ? null : paths[0];
const root = paths[paths.length - 1];

const EXT = new Set(['.html', '.htm', '.css', '.scss', '.sass', '.less', '.js', '.mjs', '.jsx', '.ts', '.tsx',
  '.vue', '.svelte', '.astro', '.php', '.twig', '.liquid', '.njk', '.hbs', '.svg']);
const SKIP = new Set(['node_modules', '.git', '.next', '.nuxt', '.svelte-kit', 'vendor', '.impeccable', 'coverage']);
const GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-[\w-]+|-apple-system|BlinkMacSystemFont|inherit|initial|unset|revert|var\(.*|\$.*|@.*)$/i;
const NEAR = 0.03; // OKLab distance below which two shades look almost the same

// ---------- colour ----------
const COLOR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgb|hsl)a?\([^()]*\)|\boklch\([^()]*\)/gi;
const clamp = x => Math.min(1, Math.max(0, x));
const toHex = rgb => '#' + rgb.map(v => Math.round(clamp(v) * 255).toString(16).padStart(2, '0')).join('');
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const unlin = v => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055);
const num = (s, scale) => (s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s) / scale);

function parseColor(raw) {
  const s = raw.toLowerCase();
  if (s[0] === '#') {
    let h = s.slice(1);
    if (h.length <= 4) h = [...h].map(c => c + c).join('');
    return '#' + h.slice(0, 6); // alpha ignored: a tint of the same colour
  }
  const p = s.slice(s.indexOf('(') + 1, -1).split(/[\s,/]+/).filter(Boolean);
  if (p.length < 3 || p.slice(0, 3).some(v => Number.isNaN(parseFloat(v)))) return null; // variables, calc()
  if (s.startsWith('rgb')) return toHex(p.slice(0, 3).map(v => num(v, 255)));
  if (s.startsWith('hsl')) {
    const h = ((parseFloat(p[0]) % 360) + 360) % 360, sat = num(p[1], 100), l = num(p[2], 100), a = sat * Math.min(l, 1 - l);
    const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return toHex([f(0), f(8), f(4)]);
  }
  const L = num(p[0], 1), C = p[1].endsWith('%') ? parseFloat(p[1]) * 0.004 : parseFloat(p[1]), H = parseFloat(p[2]) * Math.PI / 180;
  const a = C * Math.cos(H), b = C * Math.sin(H);
  const [l, m, n] = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map(v => v ** 3);
  return toHex([4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * n, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * n,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * n].map(unlin));
}
const rgbOf = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
function oklab(hex) {
  const [r, g, b] = rgbOf(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const dist = (a, b) => { const x = oklab(a), y = oklab(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
const isGrey = hex => { const [, a, b] = oklab(hex); return Math.hypot(a, b) < 0.012; };
const lum = hex => { const [r, g, b] = rgbOf(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---------- scan ----------
const files = [];
(function walk(p) {
  const st = statSync(p);
  if (st.isDirectory()) { for (const e of readdirSync(p)) if (!SKIP.has(e)) walk(join(p, e)); }
  else if (EXT.has(extname(p).toLowerCase()) && st.size < 2_000_000 && !/\.min\.(js|css)$/.test(p) && (!brandFile || resolve(p) !== resolve(brandFile))) files.push(p);
})(root);

const colors = new Map(), fonts = new Map(), loaded = new Set();
let frameworkPalette = 0, cssImports = 0;
const add = (map, key, where, n = 1) => {
  const e = map.get(key) || { count: 0, where: [] };
  e.count += n; if (e.where.length < 3) e.where.push(where); map.set(key, e);
};
const cleanFont = f => f.trim().replace(/\s*!important$/i, '').replace(/^['"\\]+|['"\\]+$/g, '').trim();
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  const name = relative(process.cwd(), f) || f;
  text.split('\n').forEach((line, i) => {
    const where = `${name}:${i + 1}`;
    // "#add" in href="#add" or url(#id) is an anchor, not a colour
    const clean = line.replace(/\b(?:href|id|for|xlink:href|aria-[\w-]+)\s*=\s*(["'])#?[^"']*\1/gi, '').replace(/url\(\s*["']?#[^)]*\)/gi, '');
    for (const m of clean.match(COLOR) || []) { const c = parseColor(m); if (c) add(colors, c, where); }
    for (const m of line.matchAll(/font-family\s*:\s*([^;}{]+)/gi)) {
      const first = cleanFont(m[1].split(',')[0]);
      if (first && !GENERIC.test(first)) add(fonts, first, where);
    }
    for (const m of line.matchAll(/--[\w-]*font[\w-]*\s*:\s*(["'][^"']+["'])/gi)) add(fonts, cleanFont(m[1]), where);
    for (const m of line.matchAll(/[?&]family=([^&"':)\s]+)/g)) for (const x of m[1].split('|')) loaded.add(decodeURIComponent(x).replace(/\+/g, ' ').toLowerCase());
    for (const m of line.matchAll(/@fontsource(?:-variable)?\/([\w-]+)/g)) loaded.add(m[1].replace(/-/g, ' '));
    for (const m of line.matchAll(/from\s+['"]next\/font\/|use\.typekit\.net|@import\s+(?:url\()?["']?https?:/g)) if (m) cssImports++;
    frameworkPalette += (line.match(/\b(?:bg|text|border|from|via|to|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g) || []).length;
  });
  for (const m of text.matchAll(/@font-face\s*\{[^}]*?font-family\s*:\s*([^;}]+)/gi)) loaded.add(cleanFont(m[1]).toLowerCase());
}
const isLoaded = f => (loaded.has(f.toLowerCase()) ? 'yes' : cssImports ? 'unknown (external or bundled font source)' : 'no source found');
const sorted = map => [...map].map(([value, e]) => ({ value, ...e })).sort((a, b) => b.count - a.count);

const print = r => {
  if (asJson) { console.log(JSON.stringify(r, null, 2)); return; }
  for (const [k, v] of Object.entries(r)) {
    if (!Array.isArray(v)) { console.log(`${k}: ${v}`); continue; }
    console.log(`\n${k} (${v.length})`);
    for (const x of v) console.log('  ' + (typeof x === 'string' ? x : Object.entries(x).map(([a, b]) => `${a === 'value' ? '' : a + ': '}${Array.isArray(b) ? b.join(', ') : b}`).join('  ')));
  }
};

if (extract) {
  print({
    scanned: files.length, frameworkPaletteClasses: frameworkPalette,
    colours: sorted(colors).slice(0, 24).map(c => ({ value: c.value, count: c.count, kind: isGrey(c.value) ? 'neutral' : 'chromatic', where: c.where })),
    fonts: sorted(fonts).map(f => ({ value: f.value, count: f.count, loaded: isLoaded(f.value), where: f.where })),
    note: 'Observed use, not an approved brand. Mark every line "observed" until the owner approves it.',
  });
  process.exit(0);
}

// ---------- brand file ----------
const brandText = readFileSync(brandFile, 'utf8');
const FORBID = /\b(avoid|never|don['’]?t|do not|forbidden|not allowed|banned)\b|unika|nie (używ|stosuj|wolno|łącz)|zakaz|niedozwolon|zabronion/i;
const allowed = new Map(), banned = new Map();
let section = false; // a heading such as "## Forbidden" covers the lines below it
brandText.split('\n').forEach((line, i) => {
  if (/^#{1,6}\s/.test(line)) section = FORBID.test(line);
  const target = section || FORBID.test(line) ? banned : allowed;
  for (const m of line.match(COLOR) || []) { const c = parseColor(m); if (c && !target.has(c)) target.set(c, { line: i + 1, text: line.trim().slice(0, 80) }); }
});
for (const c of allowed.keys()) banned.delete(c); // allowed elsewhere: the ban is about a pair or a use – check by hand
const brandLower = brandText.toLowerCase();
if (!allowed.size && ![...fonts.keys()].some(f => brandLower.includes(f.toLowerCase()))) {
  console.error('No colours or matching fonts found in the brand file. PDF or image book: write it in the DESIGN-template.md format first.');
  process.exit(2);
}
const report = { scanned: files.length, brandColours: allowed.size, frameworkPaletteClasses: frameworkPalette };
Object.assign(report, { matching: [], nearDuplicates: [], offPalette: [], neutralsOutside: [], bannedInUse: [] });
for (const c of sorted(colors)) {
  const row = { value: c.value, count: c.count, where: c.where };
  if (allowed.has(c.value)) { report.matching.push(row); continue; }
  if (banned.has(c.value)) { report.bannedInUse.push({ ...row, brandLine: banned.get(c.value).line }); continue; }
  const [nearest, d] = [...allowed.keys()].map(b => [b, dist(b, c.value)]).sort((a, b) => a[1] - b[1])[0] || [null, Infinity];
  if (d < NEAR) report.nearDuplicates.push({ ...row, brand: nearest });
  else (isGrey(c.value) ? report.neutralsOutside : report.offPalette).push(row);
}
report.brandColoursNotUsed = [...allowed.keys()].filter(c => !colors.has(c));
report.fonts = sorted(fonts).map(f => ({ value: f.value, count: f.count, inBrandFile: brandLower.includes(f.value.toLowerCase()) ? 'yes' : 'NO', loaded: isLoaded(f.value), where: f.where }));
const list = [...allowed.keys()].slice(0, 12);
report.brandPairs = list.flatMap((a, i) => list.slice(i + 1).map(b => ({ value: `${a} / ${b}`, r: contrast(a, b) })))
  .filter(p => p.r >= 3).sort((a, b) => b.r - a.r)
  .map(p => ({ value: p.value, contrast: (Math.floor(p.r * 100) / 100).toFixed(2), use: p.r >= 4.5 ? 'any text' : 'large text and UI parts only' }));
report.note = 'Leads only. Not covered: roles, proportions, images, logo, framework palette classes, colours set by scripts. Pairs under 3:1 are omitted. A "NO" font may be allowed under another name – check the brand file.';
print(report);
