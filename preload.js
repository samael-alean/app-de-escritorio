const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  guardarDato: (dato) => ipcRenderer.send('guardar-dato', dato),
  onDatoGuardado: (callback) => ipcRenderer.on('dato-guardado', (event, mensaje) => callback(mensaje)),
  abrirArchivo: () => ipcRenderer.send('abrir-archivo')
});
