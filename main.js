const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 420, height: 420, frame: false, transparent: true, resizable: false,
    hasShadow: false, alwaysOnTop: true, fullscreenable: false, maximizable: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false }
  });
  win.loadFile('app/index.html');
  // Windows can drop "always on top", so keep asking for it
  const pin = () => { if (!win.isDestroyed()) { win.setAlwaysOnTop(true, 'screen-saver'); win.moveTop(); } };
  pin();
  win.on('blur', pin);
  win.on('always-on-top-changed', (e, onTop) => { if (!onTop) setTimeout(pin, 100); });
  // size: the whole window and its contents scale together
  const fs = require('fs');
  const file = path.join(app.getPath('userData'), 'size.json');
  let scale = 1, open = false;
  try { scale = Math.min(2, Math.max(0.5, Number(JSON.parse(fs.readFileSync(file, 'utf8'))) || 1)); } catch {}
  const apply = () => {
    win.webContents.setZoomFactor(scale);
    win.setResizable(true);
    win.setSize(Math.round(420 * scale), Math.round((open ? 760 : 420) * scale));
    win.setResizable(false);
  };
  const zoom = step => {
    scale = step ? Math.min(2, Math.max(0.5, Math.round((scale + step) * 10) / 10)) : 1;
    apply();
    try { fs.writeFileSync(file, JSON.stringify(scale)); } catch {}
  };
  win.webContents.on('did-finish-load', apply);
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown' || !(input.control || input.meta)) return;
    const step = { '=': 0.1, '+': 0.1, '-': -0.1, '0': 0 }[input.key];
    if (step === undefined) return;
    e.preventDefault();
    zoom(step);
  });
  ipcMain.on('zoom', (e, step) => zoom(step));
  ipcMain.on('panel', (e, value) => { open = value; apply(); });
  ipcMain.on('quit', () => app.quit());
});
app.on('window-all-closed', () => app.quit());
