// Petits défauts d'image du jeu d'origine, corrigés dans la version PC
module.exports=({r})=>{
// la neige lointaine dépassait 255 et virait au jaune : les couleurs sont maintenant plafonnées
r("const C=new Uint8Array(N*N*4),s=v=>","const C=new Uint8ClampedArray(N*N*4),s=v=>");
r("const tx=new T.DataTexture(C,N,N,T.RGBAFormat);tx.color","const tx=new T.DataTexture(new Uint8Array(C.buffer),N,N,T.RGBAFormat);tx.color");
// la plante grimpante des villas était faite de cubes : des touffes à facettes, à demi dans le mur
r("L.b(a,e,E+.1,.62,.6,.16,i%3===1?k1:i%2?'#5f8f4a':'#74a35a')","L.re(a+(hsh(i,7)-.5)*.16,e-.06,E+.02,[[.10,0],[.38,.2],[.34,.5],[.06,.74]].map(([q,u])=>[q*(.85+hsh(i,3)*.35),u]),i%3===1?k1:i%2?'#5f8f4a':'#74a35a',6)");
};
