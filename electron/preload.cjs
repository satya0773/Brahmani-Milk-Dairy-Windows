const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isElectron: true,
  platform: process.platform,
  quitApp: () => ipcRenderer.send('app-quit'),
  printPage: () => ipcRenderer.invoke('print-page'),
  saveBinaryFile: (payload) => ipcRenderer.invoke('save-binary-file', payload),
});
