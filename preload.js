const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desk', {
  panel: open => ipcRenderer.send('panel', open),
  zoom: step => ipcRenderer.send('zoom', step),
  quit: () => ipcRenderer.send('quit')
});
