// Native
import path, { join } from 'path';

// Packages
import { BrowserWindow, app, ipcMain, nativeTheme } from 'electron';
const { registerIpcHandlers } = require(path.join(__dirname, 'ipcHandlers.js'));
import isDev from 'electron-is-dev';

const height = 600;
const width = 800;

let mainWindow;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width,
    height,
    frame: false,
    show: true,
    resizable: true,
    fullscreenable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: join(__dirname, 'preload.js'),
      webSecurity: true,
      sandbox: false,
      // ADICIONE ESTAS LINHAS:
      allowRunningInsecureContent: isDev,
      experimentalFeatures: true
    }
  });

  const port = process.env.PORT || 3000;
  const url = isDev ? `http://localhost:${port}` : join(__dirname, '../dist-vite/index.html');

  // Load the index.html of the app
  if (isDev) {
    mainWindow.loadURL(url);
    // Abre DevTools apenas quando a página carregar
    mainWindow.webContents.once('did-finish-load', () => {
      mainWindow.webContents.openDevTools();
    });
  } else {
    mainWindow.loadFile(url);
  }

  // Adiciona Content Security Policy
  mainWindow.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          isDev 
            ? "default-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:* ws://localhost:* data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:*; style-src 'self' 'unsafe-inline' http://localhost:*;" 
            : "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
        ]
      }
    });
  },
   mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  }),

  mainWindow.webContents.on('crashed', () => {
    console.error('WebContents crashed');
  })
);

  // For AppBar
  ipcMain.on('minimize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.isMinimized() ? mainWindow.restore() : mainWindow.minimize();
    }
  });
  
  ipcMain.on('maximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.isMaximized() ? mainWindow.restore() : mainWindow.maximize();
    }
  });

  ipcMain.on('close', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.close();
    }
  });

  nativeTheme.themeSource = 'dark';
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
app.whenReady().then(() => {
  console.log('📂 __dirname:', __dirname);
  console.log('📂 app.getAppPath():', app.getAppPath());
  
  // Registra os handlers IPC ANTES de criar a janela (APENAS UMA VEZ)
  registerIpcHandlers();
  
  createWindow();

  app.on('activate', () => {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Listen the channel `message` and resend the received message to the renderer process
ipcMain.on('message', (event, message) => {
  console.log(message);
  setTimeout(() => event.sender.send('message', 'common.hiElectron'), 500);
});