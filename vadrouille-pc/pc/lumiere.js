// Lumière : chaîne d'image, ombres en deux cascades, eau qui reflète le décor, brume et halos
module.exports=({r})=>{
// ---- niveaux : [demi-côté proche, définition], [demi-côté lointain, définition, une image sur n] ----
r("/* ---------- Boucle ---------- */",`/* ---------- Image : composition, ombres lointaines, halos (version PC) ---------- */
const OMP9=[[54,1408],[44,2048],[46,2304],[58,4096]],OML9=[null,[210,1536,8],[290,2560,6],[380,4096,4]];
let sunL=null;const OL9={x:1e9,y:0,z:0,n:0};
const ombQ=()=>{const n=NG(),[w,m]=OMP9[n],f=OML9[n],pose1=(l,w,m)=>{const s=l.shadow,c=s.camera;if(s.mapSize.x!==m){s.mapSize.set(m,m);if(s.map){s.map.dispose();s.map=null}}if(c.right!==w){Object.assign(c,{left:-w,right:w,top:w,bottom:-w});c.updateProjectionMatrix()}s.needsUpdate=true};
 SHW=w;pose1(sun,w,m);sun.shadow.autoUpdate=false;if(!sunL){sunL=new T.DirectionalLight('#fff',1);const s=sunL.shadow;Object.assign(s.camera,{near:1,far:1300});s.normalBias=.75;s.bias=-.00045;s.radius=1.35;s.autoUpdate=false;scene.add(sunL,sunL.target)}
 sunL.visible=sunL.castShadow=!!f;if(f)pose1(sunL,f[0],f[1]);OL9.x=1e9};
// la carte d'ombre proche est refaite une image sur deux, la lointaine de temps en temps, jamais les deux ensemble
const ombT=()=>{const n=NG(),f=OML9[n],s=sun.shadow;if(!(tick&1)||snap||tick<9||s.map===null)s.needsUpdate=true;if(!f||!sunL)return;
 const D9=f[0]*.42;cam.getWorldDirection(SHA);const l=hypot(SHA.x,SHA.z)||1,kx=cam.position.x+SHA.x/l*D9,kz=cam.position.z+SHA.z/l*D9,saut=hypot(kx-OL9.x,kz-OL9.z)>f[0]*.5;
 if(!(saut||sunL.shadow.map===null||tick%f[2]===1))return;const g=2*f[0]/f[1]*4;SHC.set(0,1,0).cross(SO).normalize();SHD.copy(SO).cross(SHC).normalize();SHE.set(kx,max(0,H(kx,kz)),kz);
 const a=round(SHE.dot(SHC)/g)*g,b=round(SHE.dot(SHD)/g)*g,c=SHE.dot(SO);sunL.target.position.set(0,0,0).addScaledVector(SHC,a).addScaledVector(SHD,b).addScaledVector(SO,c);sunL.position.copy(SO).multiplyScalar(600).add(sunL.target.position);OL9.x=kx;OL9.z=kz;sunL.shadow.needsUpdate=true};
// le soleil n'éclaire qu'une fois : la seconde lumière ne sert qu'à porter sa carte d'ombre
const ombC=()=>{const c=T.ShaderChunk,k='lights_fragment_begin',a='getDirectionalLightInfo( directionalLight, directLight );',i=c[k].indexOf('directionalLight = directionalLights[ i ];'),j=c[k].indexOf('#pragma unroll_loop_end',i);if(i<0||j<0||c[k].indexOf(a,i)<0)return;
 c[k]=c[k].slice(0,i)+\`#if NUM_DIR_LIGHT_SHADOWS < 2
\${c[k].slice(i,c[k].lastIndexOf('}',j))}
#elif UNROLLED_LOOP_INDEX == 0
 directionalLight=directionalLights[0];getDirectionalLightInfo(directionalLight,directLight);
 #ifdef USE_SHADOWMAP
 if(directLight.visible&&receiveShadow){DirectionalLightShadow s9=directionalLightShadows[0];vec3 p9=vDirectionalShadowCoord[0].xyz;vec2 b9=abs(p9.xy-.5);float e9=p9.z>1.?1.:smoothstep(.40,.49,max(b9.x,b9.y));float n9=getShadow(directionalShadowMap[0],s9.shadowMapSize,1.,s9.shadowBias,s9.shadowRadius,vDirectionalShadowCoord[0]);
  if(e9>0.){s9=directionalLightShadows[1];n9=max(0.,n9-e9*(1.-getShadow(directionalShadowMap[1],s9.shadowMapSize,1.,s9.shadowBias,s9.shadowRadius,vDirectionalShadowCoord[1])));}directLight.color*=n9;}
 #endif
 RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
}
\`+c[k].slice(j)};
// halo des lampadaires au sol, la nuit, autour du joueur
const haloI=()=>{const n=140,g=new T.PlaneGeometry(1,1).rotateX(-PI/2),u={n:{value:0}},m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'varying vec3 q;void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);q=vec3(uv*2.-1.,length(p.xyz));gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float n;varying vec3 q;void main(){float d=max(0.,1.-dot(q.xy,q.xy));gl_FragColor=vec4(vec3(1.,.70,.36)*(d*d*.25+pow(d,7.)*.09)*n*(1.-smoothstep(150.,250.,q.z)),1.);}'}),n);
 m.frustumCulled=false;m.count=0;m.visible=false;m.renderOrder=2;scene.add(m);let v=-9;const M=new T.Matrix4,Q=new T.Quaternion,Y=new T.Vector3(0,1,0),N1=new T.Vector3,A=new T.Vector3,B=new T.Vector3(11.5,1,11.5);
 ANI.push((t,nt)=>{u.n.value=nt;m.visible=nt>.03&&m.count>0;if(nt<=.03||abs(t-v)<.4)return;v=t;let k=0;const L=[];for(const e of LMP9){if(!e.im)continue;const d=hypot(e.x-P.x,e.z-P.z);if(d<250)L.push([d,e])}if(L.length>n)L.sort((a,b)=>a[0]-b[0]);
  for(const [,e] of L){if(k>=n)break;const w=e.im.instanceMatrix.array,o=e.i*16;if(abs(w[o+5])<.5)continue;A.set(.8,0,0).applyQuaternion(e.q);const x=e.x+A.x,z=e.z+A.z,y=e.y;if(abs(H(x,z)-y)<.4){N1.set(H(x-2,z)-H(x+2,z),4,H(x,z-2)-H(x,z+2)).normalize();if(N1.y>.8)Q.setFromUnitVectors(Y,N1);else Q.identity();A.set(x,H(x,z)+.10,z)}else{Q.identity();A.set(x,y+.08,z)}m.setMatrixAt(k++,M.compose(A,Q,B))}m.count=k;m.visible=k>0;m.instanceMatrix.needsUpdate=true})};
// la chaîne : décor en demi-flottant (4 échantillons), occlusion douce, mémoire pour les reflets, halo et couleurs.
// Le jeu calcule ses couleurs déjà prêtes pour l'écran : la chaîne reste dans cet espace d'un bout à l'autre.
const FX9={c:null,t:-1,cut:0,ao:null,hi:null,bl:null,gr:null,ep:null,nu:0},SV9=new T.Vector3;
const fxT=()=>max(0,NG()-FX9.cut);
const fxI=()=>{const C=FX9.c=new T.EffectComposer(R,{frameBufferType:T.HalfFloatType,multisampling:4});R.autoClear=true;const ib=C.inputBuffer;ib.isXRRenderTarget=true;ib.texture.colorSpace=T.SRGBColorSpace;C.outputBuffer.texture.colorSpace=T.NoColorSpace;
 C.addPass(new T.RenderPass(scene,cam));
 // un point isolé en profondeur (brin d'herbe d'un pixel) n'a pas de normale fiable : il ne reçoit pas d'occlusion
 const ao=FX9.ao=new T.N8AOPostPass(new T.Scene,cam,VW,VH);ao.autoDetectTransparency=false;{const o=ao.configureEffectCompositer.bind(ao);ao.configureEffectCompositer=(...a)=>{o(...a);const m=ao.standardCompositerMaterial,k='finalAo = mix(finalAo, 1.0, fogFactor);';if(!m.fragmentShader.includes(k))console.warn('occlusion');m.fragmentShader=m.fragmentShader.replace(k,'{ivec2 p9=ivec2(gl_FragCoord.xy);float z9=texelFetch(sceneDepth,p9,0).x;vec4 v9=vec4(texelFetch(sceneDepth,p9-ivec2(1,0),0).x,texelFetch(sceneDepth,p9+ivec2(1,0),0).x,texelFetch(sceneDepth,p9-ivec2(0,1),0).x,texelFetch(sceneDepth,p9+ivec2(0,1),0).x)-z9;vec2 h9=vec2(v9.x*v9.y>0.?min(abs(v9.x),abs(v9.y)):0.,v9.z*v9.w>0.?min(abs(v9.z),abs(v9.w)):0.)/max(1.-z9,1e-7);finalAo=mix(1.,max(finalAo,.42),(1.-smoothstep(.0008,.004,max(h9.x,h9.y)))*clamp(sceneTexel.a,0.,1.)*(1.-smoothstep(110.,380.,-getWorldPos(depth,vUv).z)));}')}}
 Object.assign(ao.configuration,{gammaCorrection:false,aoRadius:3.2,distanceFalloff:1,intensity:1.45,denoiseRadius:12,halfRes:true});ao.configureEffectCompositer();C.addPass(ao);
 // copie réduite de l'image et de sa profondeur : l'eau de l'image suivante y cherche ses reflets
 const hi=FX9.hi=new(class extends T.Pass{constructor(){super('memoire');this.needsSwap=false;this.needsDepthTexture=true;this.rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false});
   this.fullscreenMaterial=new T.ShaderMaterial({uniforms:{a:{value:null},d:{value:null},nf:{value:new T.Vector2(cam.near,cam.far)}},depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'uniform sampler2D a;uniform highp sampler2D d;uniform vec2 nf;varying vec2 u;void main(){float z=texture2D(d,u).r;gl_FragColor=vec4(min(texture2D(a,u).rgb,vec3(1.6)),min(6e4,nf.x*nf.y/(nf.y-z*(nf.y-nf.x))));}'})}
  setDepthTexture(t){this.fullscreenMaterial.uniforms.d.value=t}setSize(w,h){this.rt.setSize(max(1,w>>1),max(1,h>>1))}
  render(R1,i){this.fullscreenMaterial.uniforms.a.value=i.texture;R1.setRenderTarget(this.rt);R1.render(this.scene,this.camera);U.sPV.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)}});C.addPass(hi);U.sHi.value=hi.rt.texture;
 const bl=FX9.bl=new T.BloomEffect({blendFunction:T.BlendFunction.ADD,mipmapBlur:true,luminanceThreshold:1.2,luminanceSmoothing:.25,intensity:.5,radius:.72,levels:6});
 const gr=FX9.gr=new T.Effect('Couleurs',\`uniform vec4 k;uniform vec4 so;uniform highp sampler2D hi;
void mainImage(const in vec4 i,const in vec2 uv,out vec4 o){vec3 c=i.rgb;
 #ifdef RAIS
 if(so.z>.001){vec2 d=(so.xy-uv)/20.;float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.,w=1.;vec2 p=uv+d*n;for(int e=0;e<20;e++){s+=step(5e4,textureLod(hi,p,0.).a)*w;w*=.95;p+=d;}vec2 q=(uv-so.xy)*vec2(so.w,1.);c+=vec3(1.,.86,.62)*so.z*s/12.8*exp(-dot(q,q)*2.6);}
 #endif
 // épaule douce : les murs blancs en plein soleil gardent leur relief
 vec3 h=max(c-.85,0.);c=min(c,.85)+h/(1.+h*1.8);
 float l=dot(c,vec3(.299,.587,.114)),s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 c=l+(c-l)*(1.+k.x*(1.-s*.75));
 c=mix(c,c*c*(3.-2.*c),k.y);
 c*=mix(vec3(1.),mix(vec3(1.,.985,1.03),vec3(1.075,1.005,.90),smoothstep(.15,.75,l)),k.z*smoothstep(-.10,.10,c.r-c.b));
 vec2 v=uv-.5;c*=1.-k.w*smoothstep(.12,.62,dot(v,v)*1.25);
 o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}\`,{uniforms:new Map([['k',new T.Uniform(new T.Vector4)],['so',new T.Uniform(new T.Vector4)],['hi',new T.Uniform(hi.rt.texture)]])});
 const e=FX9.ep=new T.EffectPass(cam,bl,gr);e.fullscreenMaterial.encodeOutput=false;C.addPass(e);FX9.t=-1;C.setSize(VW,VH,false)};
// réglage selon le niveau, moins ce que la fluidité a demandé de retirer
const fxQ=()=>{const t=fxT();U.sRf.value=FX9.c&&NG()?[0,18,28,40][t]:0;if(!FX9.c||FX9.t===t)return;FX9.t=t;const a=FX9.ao,c=a.configuration;a.enabled=t>0;if(t>0){const h=t<3;if(c.halfRes!==h)c.halfRes=h;const s=[8,8,16,16][t],d=[4,4,8,8][t];if(c.aoSamples!==s)c.aoSamples=s;if(c.denoiseSamples!==d)c.denoiseSamples=d}FX9.hi.enabled=t>0;const g=FX9.gr.defines,q=t>2;if(g.has('RAIS')!==q){q?g.set('RAIS','1'):g.delete('RAIS');FX9.ep.recompile()}};
const fxS=()=>{if(FX9.c&&NG())FX9.c.setSize(VW,VH,false)};
const dessine=dt=>{ombT();R.info.autoReset=false;R.info.reset();if(!NG()){U.sRf.value=0;R.render(scene,cam);return}if(!FX9.c)fxI();fxQ();
 const n=U.night.value,y=U.sSun.value.y,or=ss(.34,.06,y)*ss(-.12,.0,y),k=FX9.gr.uniforms.get('k').value,so=FX9.gr.uniforms.get('so').value;k.set(.10+.05*or,.05,or*.9,.085);FX9.bl.luminanceMaterial.threshold=lerp(1.14+.10*or,.84,n);FX9.bl.intensity=lerp(.45-.2*or,.40,n);
 so.z=0;if(FX9.t>2&&n<.5){SV9.copy(U.sSun.value).multiplyScalar(1e3).add(cam.position).applyMatrix4(cam.matrixWorldInverse);if(SV9.z<0){SV9.applyMatrix4(cam.projectionMatrix);so.set(SV9.x*.5+.5,SV9.y*.5+.5,(.055-.01*or)*ss(1.5,.8,max(abs(SV9.x),abs(SV9.y)))*ss(-.06,.02,y),cam.aspect)}}
 if(FX9.nu){k.set(0,0,0,0);so.z=0;FX9.bl.intensity=0}R.autoClear=false;FX9.c.render(dt);R.autoClear=true;R.setRenderTarget(null)};

/* ---------- Boucle ---------- */`);
r("const batch=(k,parts,L0,h)=>{","const LMP9=[];const batch=(k,parts,L0,h)=>{");
r("const t=tpl(parts),g=geom(t.n,t.P,t.Q,t.C),Z=new Map;for(const e of L0){const c=cel(e.x,e.z);","if(k==='lampe')for(const e of L0)LMP9.push(e);const t=tpl(parts),g=geom(t.n,t.P,t.Q,t.C),Z=new Map;for(const e of L0){const c=cel(e.x,e.z);");
// ---- branchement ----
r("{const m=R.shadowMap;m.autoUpdate=!(tick&1)||snap||tick<9;R.render(scene,cam);m.autoUpdate=true}","dessine(dt)");
r("R.setSize(VW,VH,false);cam.aspect=VW/VH;","R.setSize(VW,VH,false);fxS();cam.aspect=VW/VH;");
r("R.shadowMap.enabled=true;","ombC();R.shadowMap.enabled=true;");
r("if(S.hq&&!S.eco){KD=KDM;SHW=76;sun.shadow.mapSize.set(2304,2304);Object.assign(sun.shadow.camera,{left:-SHW,right:SHW,top:SHW,bottom:-SHW});sun.shadow.camera.updateProjectionMatrix()}","if(S.hq&&!S.eco)KD=KDM;ombQ();haloI();");
r("SHW=q?76:54;const m=q?2304:1408;if(sun.shadow.mapSize.x!==m){sun.shadow.mapSize.set(m,m);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}Object.assign(sun.shadow.camera,{left:-SHW,right:SHW,top:SHW,bottom:-SHW});sun.shadow.camera.updateProjectionMatrix()}","ombQ();FX9.cut=0;");
r("m.receiveShadow=st===1;","m.receiveShadow=st<4;");
// ---- le jeu rame : un cran d'effets part d'abord, puis la distance, puis un second cran ; retour dans l'ordre inverse ----
r("if(tick%90===0){if(KD>1&&avg>.0205","if(tick%90===0){if(avg>.0205&&FX9.cut<min(NG(),KD>1.300?1:2)){FX9.cut++;good=0}else if(FX9.cut&&avg<.0174&&PR>=PMAX-.01&&KD>=KDM-.01&&ups<14&&++good>12){good=0;ups++;FX9.cut--}else if(KD>1&&avg>.0205");
// ---- brume selon la distance et l'altitude ----
r("sHz:{value:1/19e3},","sHz:{value:1/19e3},sBr:{value:0},sHi:{value:null},sPV:{value:new T.Matrix4},sRf:{value:0},");
r("uniform float sLo,night,t,sHz;","uniform float sLo,night,t,sHz,sBr;");
r("float fg(float d,float y){return 1.-exp(-d*sHz);}","float fg(float d,float y){float a=max(cameraPosition.y,0.),b=max(y,0.),h=b-a;float m=abs(h)<.5?exp(-a/85.):85.*(exp(-a/85.)-exp(-b/85.))/h;return 1.-exp(-d*(sHz+sBr*m));}");
r("U.sLo.value=ss(.12,-.02,e);","U.sLo.value=ss(.12,-.02,e);U.sBr.value=lerp(1/3e4,1/7e3,ss(.42,.05,e))*(1-.4*n);");
r("st=step(.9945,h3(q))","st=step(.9920,h3(q))");
r("k=smoothstep(.47,.70,n)*smoothstep(.015,.2,d.y)","k=smoothstep(.45,.66,n)*smoothstep(.015,.2,d.y)");
r("c=mix(c,mix(lo,hi,sh),k*.9);","sh=mix(sh,1.,(1.-k)*.45);c=mix(c,mix(lo,hi,sh),k*.92);");
r("c=mix(c,max(c,mix(sSunC,vec3(1.),.7)),smoothstep(.99915","c=mix(c,max(c,mix(sSunC,vec3(1.),.7)*1.35),smoothstep(.99915");
r("fg(length(vFW),wp.y));}')","fg(length(vFW),wp.y));'+(k==='grass'?'gl_FragColor.a=.2;':'')+'}')");
// ---- eau ----
r("uniform sampler2D hm,sEx;uniform vec3 lit;varying vec3 w;","uniform sampler2D hm,sEx;uniform highp sampler2D sHi;uniform mat4 sPV;uniform float sRf;uniform vec3 lit;varying vec3 w;\n// reflet du décor : on suit le rayon dans l'image précédente\nvec4 rfl(vec3 o,vec3 q){vec4 f9=vec4(0.);float w9=(sPV*vec4(o,1.)).w,s=.5,p=0.,g=pow(9000.,1./sRf);vec2 z=vec2(textureSize(sHi,0));for(int i=0;i<40;i++){if(float(i)>=sRf)break;vec4 c=sPV*vec4(o+q*s,1.);if(c.w<.5)break;vec2 u=c.xy/c.w*.5+.5;if(u.x<-.15||u.x>1.15||u.y>1.||u.y<0.)break;float a9=texelFetch(sHi,ivec2(clamp(u,0.,.999)*z),0).a,d=c.w-a9;if(d>0.&&d>=(s-p)*1.3+.6&&f9.a<=0.&&a9>w9*1.02)f9=vec4(textureLod(sHi,clamp(u,.002,.998),0.).rgb,smoothstep(-.14,-.01,min(u.x,1.-u.x))*smoothstep(0.,.05,1.-u.y));if(d>0.&&d<(s-p)*1.3+.6){float a=p,b=s;for(int k=0;k<5;k++){float m=(a+b)*.5;c=sPV*vec4(o+q*m,1.);u=c.xy/c.w*.5+.5;if(c.w>texelFetch(sHi,ivec2(clamp(u,0.,.999)*z),0).a)b=m;else a=m;}vec2 e=min(u,1.-u);u.x=clamp(u.x,.002,.998);vec2 k9=vec2(1.5,4.)/z*smoothstep(30.,160.,w9);return vec4((textureLod(sHi,u,0.).rgb*2.+textureLod(sHi,u+k9,0.).rgb+textureLod(sHi,u-k9,0.).rgb+textureLod(sHi,u+vec2(k9.x,-k9.y)*.6,0.).rgb+textureLod(sHi,u-vec2(k9.x,-k9.y)*.6,0.).rgb)/6.,smoothstep(-.14,-.01,e.x)*smoothstep(0.,.05,e.y));}p=s;s*=g;}return f9;}\n");
r("c=mix(c,skyB(r),min(f,.85));c+=sLC*(glint(r,260.)*1.5+glint(r,34.)*.20);",`vec3 rs=skyB(r);
 if(sRf>.5&&f>.04){vec3 q=reflect(V,normalize(vec3(-g.x*.035,1.,-g.y*.035)));q.y=max(abs(q.y),.004);vec4 e4=rfl(w,q);rs=mix(rs,e4.rgb,e4.a*.92);}
 c=mix(c,rs,min(f,.85));c+=sLC*(glint(r,260.)*1.1+glint(r,34.)*.14);
 // chemin de soleil : une traînée calme vers l'horizon
 {vec2 a2=normalize(r.xz+1e-4),b2=normalize(sL.xz+1e-4);float tz=max(dot(a2,b2),0.);c+=sLC*pow(tz,90.)*exp(-abs(r.y-sL.y)*4.5)*smoothstep(.40,.72,a.b*.5+b.b*.5)*.22*smoothstep(.75,.2,sL.y);}`);
r("vec3 c=mix(vec3(.62,.86,.76),vec3(.22,.72,.72),smoothstep(.1,1.6,d));c=mix(c,vec3(.07,.47,.58),smoothstep(1.4,5.,d));","vec3 c=mix(vec3(.66,.90,.80),vec3(.27,.79,.76),smoothstep(.1,1.5,d));c=mix(c,vec3(.08,.52,.62),smoothstep(1.3,5.2,d));");
r("float fo=clamp(max(max(ed,lc),max(br,cl)),0.,1.);","float fo=clamp(max(max(ed,lc),max(br,cl)),0.,1.);fo*=mix(1.,smoothstep(.26,.58,texture2D(sNt,w.xz*.31+vec2(t*.01,-t*.013)).b),.6*(1.-smoothstep(60.,220.,dz)));");
r("c=mix(c,skyB(normalize(fd)),1.-exp(-pow(dz/13000.,1.4)));","c=mix(c,skyB(normalize(fd)),max(1.-exp(-pow(dz/13000.,1.4)),fg(dz,0.)*.85));");
// l'occlusion lit la part d'eau dans la transparence de l'image : la mer n'est pas noircie par ses fonds
r("new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:'varying vec3 w;","new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,vertexShader:'varying vec3 w;");
r("DK,NG,inf:","DK,NG,FX9,LMP9,sunL:()=>sunL,inf:");
};
