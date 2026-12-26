// Vadrouille pour PC : une fenêtre plein écran, sans Internet
const {app,BrowserWindow,Menu,protocol,net,ipcMain,session}=require('electron'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const ICI=path.join(__dirname,'app');let F=null;
app.commandLine.appendSwitch('force_high_performance_gpu');
for(const s of['disable-component-update','disable-background-networking','disable-domain-reliability'])app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
if(process.env.VAD_PROFIL)app.setPath('userData',process.env.VAD_PROFIL);
protocol.registerSchemesAsPrivileged([{scheme:'jeu',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true}}]);
const FIC=()=>path.join(app.getPath('userData'),'sauvegarde.json');
if(!app.requestSingleInstanceLock())app.quit();else{
 // rouvert pendant la fermeture : le programme se relance tout seul
 let fin=0;app.on('before-quit',()=>{fin=1});
 app.on('second-instance',()=>{if(fin){if(fin<2){fin=2;app.relaunch()}return}if(F){if(F.isMinimized())F.restore();F.focus()}});
 ipcMain.on('lire',e=>{e.returnValue=null;for(const f of[FIC(),FIC()+'.bak'])try{const t=fs.readFileSync(f,'utf8');JSON.parse(t);e.returnValue=t;return}catch{}});
 // écriture dans un fichier à côté puis échange : une coupure ne peut pas abîmer la partie
 ipcMain.on('sauver',(e,t)=>{e.returnValue=1;try{if(typeof t!=='string'||t.length>5e6)return;JSON.parse(t);const f=FIC();fs.writeFileSync(f+'.tmp',t);if(fs.existsSync(f))fs.copyFileSync(f,f+'.bak');fs.renameSync(f+'.tmp',f)}catch(x){console.error('sauvegarde',x.message)}});
 ipcMain.on('plein',()=>F&&F.setFullScreen(!F.isFullScreen()));
 ipcMain.on('quitter',()=>app.quit());
 app.whenReady().then(()=>{const se=session.defaultSession;se.setSpellCheckerLanguages([]);se.setSpellCheckerEnabled(false);
  protocol.handle('jeu',q=>{const u=new URL(q.url),p=path.normalize(path.join(ICI,decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname)));if(p!==ICI&&!p.startsWith(ICI+path.sep))return new Response('',{status:403});return net.fetch(pathToFileURL(p).toString()).catch(()=>new Response('',{status:404}))});
  const s=session.defaultSession,ok=['pointerLock','fullscreen'];s.setPermissionRequestHandler((w,p,c)=>c(ok.includes(p)));s.setPermissionCheckHandler((w,p)=>ok.includes(p));
  // aucun accès au réseau
  s.webRequest.onBeforeRequest((d,c)=>c({cancel:/^(https?|wss?|ftp):/.test(d.url)}));
  Menu.setApplicationMenu(null);
  F=new BrowserWindow({width:1600,height:900,minWidth:960,minHeight:540,fullscreen:!process.env.VAD_FENETRE,backgroundColor:'#000000',title:'Vadrouille',icon:path.join(__dirname,'build/icon.png'),show:false,webPreferences:{preload:path.join(__dirname,'pont.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,devTools:!app.isPackaged,spellcheck:false,backgroundThrottling:true}});
  const montre=()=>{if(F&&!F.isVisible()){F.show();F.focus()}};F.once('ready-to-show',montre);setTimeout(montre,4000);F.on('page-title-updated',e=>e.preventDefault());
  F.webContents.setWindowOpenHandler(()=>({action:'deny'}));F.webContents.on('will-navigate',e=>e.preventDefault());
  F.webContents.setVisualZoomLevelLimits(1,1);
  F.webContents.on('render-process-gone',(e,d)=>{if(d.reason!=='clean-exit')F.loadURL('jeu://vadrouille/')});
  F.loadURL('jeu://vadrouille/')});
 app.on('window-all-closed',()=>app.quit())}
