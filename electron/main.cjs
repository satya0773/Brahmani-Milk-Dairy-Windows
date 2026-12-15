const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

let mainWindow = null;

// Windows 10 & Windows 11 App User Model ID for taskbar grouping & shortcuts
if (process.platform === 'win32') {
  app.setAppUserModelId('com.brahmanidairy.gundau');
}

// Keep offline IndexedDB & localStorage safely inside a dedicated persistent directory
const userDataPath = app.getPath('userData');
if (!fs.existsSync(userDataPath)) {
  fs.mkdirSync(userDataPath, { recursive: true });
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 1024,
    minHeight: 680,
    title: 'Brahmani Milk Dairy, Gundau',
    backgroundColor: '#F4F7F6',
    autoHideMenuBar: true,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

ipcMain.on('app-quit', () => {
  app.quit();
});

ipcMain.handle('print-page', async () => {
  if (!mainWindow) return { ok: false };
  return new Promise((resolve) => {
    mainWindow.webContents.print(
      {
        silent: false,
        printBackground: true,
      },
      (success, failureReason) => {
        resolve({ ok: success, error: failureReason || null });
      }
    );
  });
});

ipcMain.handle('save-binary-file', async (_event, payload) => {
  if (!mainWindow || !payload || !payload.fileName) {
    return { saved: false };
  }
  const { fileName, base64Data, filters } = payload;
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Save File — Brahmani Milk Dairy, Gundau',
    defaultPath: path.join(app.getPath('documents'), fileName),
    filters: Array.isArray(filters) ? filters : undefined,
  });

  if (result.canceled || !result.filePath) {
    return { saved: false, canceled: true };
  }

  const buffer = Buffer.from(base64Data, 'base64');
  fs.writeFileSync(result.filePath, buffer);
  return { saved: true, filePath: result.filePath };
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
