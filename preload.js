const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  generateImage: (prompt, size) => ipcRenderer.invoke('generate-image', prompt, size)
});