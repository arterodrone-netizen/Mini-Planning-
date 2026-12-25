const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('PCAPP',{lire:()=>ipcRenderer.sendSync('lire'),sauver:t=>ipcRenderer.sendSync('sauver',t),plein:()=>ipcRenderer.send('plein'),quitter:()=>ipcRenderer.send('quitter')});
