/* The atlas in a window of its own. The pages are served from inside the app at atlas://site/, so nothing is fetched from the internet. */
const { app, BrowserWindow, Menu, net, protocol, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = app.isPackaged ? path.join(process.resourcesPath, 'site') : path.join(__dirname, '../../site');
const HOME = 'atlas://site/index.html';
const SMOKE = process.argv.includes('--smoke'); // open, check that the shelf and a topic appear, and quit

protocol.registerSchemesAsPrivileged([{ scheme: 'atlas', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

const outside = url => { if (/^https?:\/\//.test(url)) shell.openExternal(url); };

function open() {
  const w = new BrowserWindow({ width: 1280, height: 860, minWidth: 360, minHeight: 480, show: !SMOKE, backgroundColor: '#ffffff', webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false } });
  w.webContents.setWindowOpenHandler(({ url }) => { outside(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('atlas://site/')) { e.preventDefault(); outside(url); } });
  w.loadURL(HOME);
  return w;
}

async function smoke(w) {
  const run = js => w.webContents.executeJavaScript(js);
  await new Promise(r => w.webContents.once('did-finish-load', r));
  const topics = await run(`document.querySelectorAll('#shelf > *').length`);
  await run(`location.hash = '#myths'`);
  let ok = false;
  for (let i = 0; i < 50 && !ok; i++) {
    await new Promise(r => setTimeout(r, 200));
    ok = await run(`!!document.querySelector('#fr').contentDocument?.querySelector('#play')`);
  }
  console.log(`smoke: ${topics} topics on the shelf, myths ${ok ? 'opened' : 'did not open'}`);
  app.exit(topics >= 8 && ok ? 0 : 1);
}

app.whenReady().then(() => {
  protocol.handle('atlas', req => {
    const u = new URL(req.url);
    const file = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''));
    if (u.host !== 'site' || !file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).href).catch(() => new Response('Not found', { status: 404 }));
  });
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  const w = open();
  if (SMOKE) smoke(w).catch(e => { console.error(e); app.exit(1); });
  app.on('activate', () => BrowserWindow.getAllWindows().length || open());
});
app.on('window-all-closed', () => process.platform === 'darwin' || app.quit());
