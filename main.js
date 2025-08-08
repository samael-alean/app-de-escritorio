const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    title: 'App Bonita en Electron',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.on('guardar-dato', (event, dato) => {
  const rutaArchivo = path.join(__dirname, 'datos.json');
  fs.writeFileSync(rutaArchivo, JSON.stringify(dato, null, 2));
  event.reply('dato-guardado', '¡Datos guardados con éxito!');
});

ipcMain.on('abrir-archivo', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile']
  });
  console.log('Archivo seleccionado:', result.filePaths);
});
