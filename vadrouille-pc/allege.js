// retire dxcompiler.dll : sert seulement à WebGPU, le jeu utilise WebGL (l'installateur doit rester sous 100 Mio pour GitHub)
const fs=require('fs'),path=require('path');
exports.default=async c=>fs.rmSync(path.join(c.appOutDir,'dxcompiler.dll'),{force:true});
