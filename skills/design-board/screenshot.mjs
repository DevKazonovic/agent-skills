import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const [outDir, ...pairs] = process.argv.slice(2);
if (!outDir || pairs.length === 0 || pairs.length % 2 !== 0) {
  console.error('usage: node screenshot.mjs <outDir> <name> <url> [<name> <url> ...]');
  process.exit(1);
}

const width = Number(process.env.WIDTH ?? 1440);
const phone = width < 768;
const viewport = { width, height: phone ? 844 : 900, mobile: phone };
const hide = process.env.HIDE;
const chromePath = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = join(outDir, '.chrome-profile');
mkdirSync(profile, { recursive: true });

const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--force-color-profile=srgb',
  'about:blank',
], { stdio: 'ignore' });

async function chromePort() {
  const file = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    if (existsSync(file)) {
      const port = readFileSync(file, 'utf8').split('\n')[0];
      if (port) return port;
    }
    await sleep(100);
  }
  throw new Error('Chrome did not start');
}

function connect(url) {
  const ws = new WebSocket(url);
  let nextId = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    for (const listener of listeners) listener(message);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method) => new Promise((resolve) => {
    listeners.push((message) => { if (message.method === method) resolve(message.params); });
  });
  return new Promise((resolve, reject) => {
    ws.onopen = () => resolve({ send, once, close: () => ws.close() });
    ws.onerror = () => reject(new Error(`cannot connect to ${url}`));
  });
}

async function shoot(port, name, url) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const page = await connect(target.webSocketDebuggerUrl);
  try {
    await page.send('Page.enable');
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
    await page.send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 2 });
    const loaded = page.once('Page.loadEventFired');
    await page.send('Page.navigate', { url });
    await Promise.race([loaded, sleep(30000)]);
    await page.send('Runtime.evaluate', {
      expression: `(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
        await document.fonts.ready;
      })()`,
      awaitPromise: true,
    });
    if (hide) {
      const css = JSON.stringify(`${hide}{display:none !important}`);
      await page.send('Runtime.evaluate', {
        expression: `document.head.appendChild(Object.assign(document.createElement('style'), { textContent: ${css} }))`,
      });
    }
    await sleep(1200);
    const metrics = await page.send('Page.getLayoutMetrics');
    const height = Math.ceil(metrics.cssContentSize.height);
    const scale = height > 7900 ? 1 : 2;
    if (scale !== 2) {
      await page.send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: scale });
      await sleep(500);
    }
    const shot = await page.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 80,
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height, scale: 1 },
    });
    const bytes = Buffer.from(shot.data, 'base64');
    const file = join(outDir, `${name}.jpg`);
    writeFileSync(file, bytes);
    console.log(`${name} ${width}x${height} ${Math.round(bytes.length / 1024)}KB ${file}`);
  } finally {
    page.close();
  }
}

let failed = false;
try {
  const port = await chromePort();
  for (let i = 0; i < pairs.length; i += 2) {
    try {
      await shoot(port, pairs[i], pairs[i + 1]);
    } catch (error) {
      failed = true;
      console.error(`${pairs[i]} failed: ${error.message}`);
    }
  }
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
