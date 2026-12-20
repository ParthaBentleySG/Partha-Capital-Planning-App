const {app, BrowserWindow, shell} = require('electron');
const path = require('node:path');
app.whenReady().then(() => {
  const win = new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:600,
    webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,
      webSecurity:true,devTools:false}});
  win.webContents.setWindowOpenHandler(({url}) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return {action:'deny'};
  });
  win.webContents.on('will-navigate',(event,url)=>{
    if (!url.startsWith('file://')) event.preventDefault();
  });
  win.loadFile(path.join(__dirname,'index.html'));
});
app.on('window-all-closed',()=>app.quit());
