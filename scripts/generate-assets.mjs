import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { PAGES } from './seo-data.mjs';

const ROOT = path.resolve('F:/projects/custom-logic');
const OUT_OG = path.join(ROOT, 'assets', 'og');
const OUT_OG_PAGES = path.join(OUT_OG, 'pages');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cl-og-'));

fs.mkdirSync(OUT_OG, { recursive: true });
fs.mkdirSync(OUT_OG_PAGES, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const CHROME = chromeCandidates.find((p) => fs.existsSync(p));
if (!CHROME) {
  console.error('Chrome or Edge not found. Set CHROME_PATH.');
  process.exit(1);
}

const font = (name) => {
  const file = path.join(ROOT, 'assets', 'fonts', name);
  return fs.existsSync(file) ? fs.readFileSync(file).toString('base64') : '';
};
const INTER = font('inter-latin.woff2');
const MONO400 = font('dm-mono-400-latin.woff2');
const MONO500 = font('dm-mono-500-latin.woff2');

const fontsCss = `
@font-face{font-family:'Inter';font-style:normal;font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,${INTER}) format('woff2')}
@font-face{font-family:'DM Mono';font-style:normal;font-weight:400;font-display:block;src:url(data:font/woff2;base64,${MONO400}) format('woff2')}
@font-face{font-family:'DM Mono';font-style:normal;font-weight:500;font-display:block;src:url(data:font/woff2;base64,${MONO500}) format('woff2')}`;

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function iconHtml(size, maskable = false) {
  const mark = maskable ? size * 0.4 : size * 0.5;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:${size}px;height:${size}px;overflow:hidden;background:#1F7A5A}
body{display:grid;place-items:center}
.mark{width:${mark}px;height:${mark}px;display:grid;place-items:center;color:#FFE08A;font-family:'DM Mono',monospace;font-weight:500;font-size:${mark * 0.44}px;letter-spacing:-1px}
</style></head><body><div class="mark">CL</div></body></html>`;
}

function iconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Custom Logic SA">
<rect width="64" height="64" rx="13" fill="#1F7A5A"/>
<text x="32" y="41" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="25" font-weight="600" fill="#FFE08A" letter-spacing="-1">CL</text>
</svg>
`;
}

function categoryFor(pathname, data) {
  if (data.type === 'article' || data.type === 'report') return data.section || 'Insights';
  if (data.type === 'case') return 'Case study';
  if (data.type === 'product') return 'Product';
  if (data.type === 'service') return 'Service';
  if (data.type === 'hub') {
    if (pathname.startsWith('/insights/')) return 'Insights';
    if (pathname.startsWith('/products/')) return 'Products';
    if (pathname.startsWith('/services/')) return 'Services';
    if (pathname.startsWith('/work/')) return 'Case studies';
    if (pathname.startsWith('/resources/')) return 'Resources';
    return 'Company';
  }
  if (data.type === 'about') return 'About';
  if (data.type === 'contact') return 'Contact';
  if (data.type === 'hosting') return 'Hosting offer';
  if (data.type === 'legal') return 'Legal';
  if (pathname === '/') return 'Software product engineering';
  if (pathname === '/engineering/') return 'Engineering';
  return 'Company';
}

function ogHtml(title, category) {
  const len = title.length;
  const size = len > 96 ? 46 : len > 76 ? 52 : len > 58 ? 58 : 64;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#F7F5EF;color:#0A0A0A;font-family:'Inter',sans-serif}
.frame{position:relative;width:1200px;height:630px;padding:62px 72px 54px 86px;display:flex;flex-direction:column;justify-content:space-between;background:#F7F5EF}
.frame:before{content:"";position:absolute;left:0;top:0;bottom:0;width:14px;background:#0B3D2E}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font-size:30px;font-weight:700;letter-spacing:-.8px}
.mark{width:58px;height:58px;border-radius:13px;background:#0B3D2E;color:#C9A227;display:grid;place-items:center;font-family:'DM Mono',monospace;font-size:21px;font-weight:500;letter-spacing:-1px}
.pill{display:inline-flex;align-items:center;padding:10px 16px;border:1px solid #CFCABC;border-radius:999px;background:#FFFFFF;color:#0B3D2E;font-family:'DM Mono',monospace;font-size:16px;font-weight:500;letter-spacing:1.4px;text-transform:uppercase}
h1{max-width:1000px;font-size:${size}px;line-height:1.07;letter-spacing:-${(size * 0.035).toFixed(1)}px;font-weight:700;color:#0A0A0A;display:block}
.bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding-top:24px;border-top:2px solid #E3E0D6}
.domain{font-family:'DM Mono',monospace;font-size:19px;font-weight:500;letter-spacing:2px;text-transform:uppercase;color:#1F7A5A}
.note{font-family:'DM Mono',monospace;font-size:16px;letter-spacing:1px;text-transform:uppercase;color:#5B665F}
.accent{color:#C9A227}
</style></head><body><div class="frame">
<div class="top"><div class="brand"><span class="mark">CL</span><span>Custom Logic SA</span></div><span class="pill">${esc(category)}</span></div>
<h1>${esc(title)}</h1>
<div class="bottom"><span class="domain">customlogic.tech</span><span class="note">Software product engineering <span class="accent">/</span> South Africa</span></div>
</div></body></html>`;
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), bytes: b.length };
}

// Start one headless Chrome and drive it over the DevTools protocol.
const port = 9500 + Math.floor(Math.random() * 300);
const profile = path.join(TMP, 'chrome-profile');
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--disable-dev-shm-usage', '--hide-scrollbars',
  '--force-device-scale-factor=1', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitForChrome() {
  for (let i = 0; i < 150; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (r.ok) return;
    } catch {}
    await sleep(100);
  }
  throw new Error('Chrome did not start');
}

let ws;
let send;
let waitEvent;
let shotCount = 0;
async function connect() {
  await waitForChrome();
  let list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
  let page = list.find((t) => t.type === 'page');
  if (!page) {
    page = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json());
  }
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const listeners = new Set();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    else for (const l of [...listeners]) l(msg);
  };
  send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  waitEvent = (method, ms = 8000) => new Promise((res) => {
    const h = (m) => { if (m.method === method) { listeners.delete(h); res(); } };
    listeners.add(h);
    setTimeout(() => { listeners.delete(h); res(); }, ms);
  });
  await send('Page.enable');
}

async function screenshot(html, file, width, height) {
  const htmlFile = path.join(TMP, `shot-${shotCount++}.html`);
  fs.writeFileSync(htmlFile, html);
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  const loaded = waitEvent('Page.loadEventFired');
  await send('Page.navigate', { url: 'file:///' + htmlFile.replace(/\\/g, '/') });
  await loaded;
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>true)', awaitPromise: true });
  await send('Runtime.evaluate', { expression: 'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))', awaitPromise: true });
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, fromSurface: true });
  fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
}

function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  const datas = [];
  let offset = 6 + pngs.length * 16;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
    datas.push(data);
  }
  return Buffer.concat([header, ...entries, ...datas]);
}

try {
  await connect();

  for (const size of [32, 48, 96, 180, 192, 512]) {
    const file = path.join(TMP, `icon-${size}.png`);
    await screenshot(iconHtml(size), file, size, size);
    if (size === 96) fs.copyFileSync(file, path.join(ROOT, 'favicon-96x96.png'));
    if (size === 180) fs.copyFileSync(file, path.join(ROOT, 'apple-touch-icon.png'));
    if (size === 192) fs.copyFileSync(file, path.join(ROOT, 'icon-192.png'));
    if (size === 512) fs.copyFileSync(file, path.join(ROOT, 'icon-512.png'));
  }
  await screenshot(iconHtml(512, true), path.join(ROOT, 'icon-maskable-512.png'), 512, 512);
  await screenshot(iconHtml(512), path.join(OUT_OG, 'custom-logic-logo.png'), 512, 512);
  fs.writeFileSync(path.join(ROOT, 'favicon.svg'), iconSvg());
  fs.writeFileSync(path.join(ROOT, 'favicon.ico'), buildIco([
    { size: 32, data: fs.readFileSync(path.join(TMP, 'icon-32.png')) },
    { size: 48, data: fs.readFileSync(path.join(TMP, 'icon-48.png')) },
  ]));

  const manifest = {
    name: 'Custom Logic SA',
    short_name: 'Custom Logic SA',
    description: 'Software product engineering from South Africa.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#F7F5EF',
    theme_color: '#0B3D2E',
    lang: 'en-ZA',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  fs.writeFileSync(path.join(ROOT, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

  await screenshot(ogHtml('Software product engineering from South Africa', 'Custom Logic SA'), path.join(OUT_OG, 'custom-logic.png'), 1200, 630);

  let count = 0;
  if (!process.argv.includes('--icons-only')) {
    for (const [pathname, data] of Object.entries(PAGES)) {
      const title = data.h1.replace(/\.$/, '');
      const category = categoryFor(pathname, data);
      const slug = pathname === '/' ? 'home' : pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-');
      const out = path.join(OUT_OG_PAGES, slug + '.png');
      await screenshot(ogHtml(title, category), out, 1200, 630);
      const s = pngSize(out);
      if (s.w !== 1200 || s.h !== 630) throw new Error(`${slug} wrong size ${s.w}x${s.h}`);
      if (s.bytes > 300 * 1024) console.warn('over 300KB', slug, s.bytes);
      count++;
    }
  }

  for (const f of ['favicon.ico', 'favicon.svg', 'favicon-96x96.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'site.webmanifest']) {
    console.log(f, fs.statSync(path.join(ROOT, f)).size, 'bytes');
  }
  console.log('logo', pngSize(path.join(OUT_OG, 'custom-logic-logo.png')));
  console.log('og pages', count);
} finally {
  try { ws && ws.close(); } catch {}
  try { chrome.kill(); } catch {}
  await sleep(300);
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch {}
}
