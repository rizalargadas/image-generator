const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const axios = require('axios');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Handle image generation request
ipcMain.handle('generate-image', async (event, prompt, size) => {
  try {
    // Using Pollinations AI - completely free, no API key needed
    const encodedPrompt = encodeURIComponent(prompt);
    const [width, height] = size.split('x');
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true`;

    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      timeout: 60000
    });

    // Convert array buffer to base64
    const base64Image = Buffer.from(response.data).toString('base64');
    return { success: true, image: `data:image/jpeg;base64,${base64Image}` };
  } catch (error) {
    console.error('Error generating image:', error);
    return {
      success: false,
      error: error.message || 'Failed to generate image. Please try again.'
    };
  }
});