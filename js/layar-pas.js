
/* ===== BLOK: JS_LAYAR_PAS (pas layar otomatis, perbaikan soal tercrop, tombol fullscreen) ===== */
(function(){
const $$=id=>document.getElementById(id),B=document.body;
/* --- tombol layar penuh (pojok kanan atas) --- */
const de=document.documentElement;
const reqFs=de.requestFullscreen||de.webkitRequestFullscreen||de.msRequestFullscreen;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const keluarFs=()=>(document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document);
const fb=document.createElement('button');fb.id='btnFull';fb.type='button';fb.title='Layar penuh';fb.setAttribute('aria-label','Layar penuh');
fb.innerHTML='<svg class="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><svg class="k" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
const ts=document.createElement('div');ts.id='toastFs';
B.appendChild(fb);B.appendChild(ts);
if(!reqFs||(document.fullscreenEnabled===false&&!document.webkitFullscreenEnabled))B.classList.add('nofs');
function toast(t){ts.textContent=t;ts.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>{ts.style.display='none';},4500);}
fb.onclick=()=>{
 if(fsEl()){keluarFs();return;}
 try{
  const r=reqFs.call(de);
  const lock=()=>{try{if(matchMedia('(pointer:coarse)').matches&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};
  if(r&&r.then)r.then(lock).catch(()=>toast('Layar penuh diblokir browser. Buka tautan web ini langsung (bukan di dalam halaman tersemat).'));else lock();
 }catch(e){toast('Layar penuh tidak didukung di perangkat ini.');}
};
function ubahFs(){B.classList.toggle('layarpenuh',!!fsEl());fb.title=fsEl()?'Keluar layar penuh':'Layar penuh';if(!fsEl()){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();}catch(e){}}jadwal();}
document.addEventListener('fullscreenchange',ubahFs);document.addEventListener('webkitfullscreenchange',ubahFs);

/* --- penanda layar bermain --- */
const hint=document.createElement('div');hint.id='putarHp';hint.textContent='📱 Putar HP ke mode mendatar (landscape) supaya permainan lebih besar.';
const kartu=document.querySelector('#main .kartu');if(kartu)kartu.insertBefore(hint,kartu.children[1]||null);
const _ke=ke;ke=function(id){_ke(id);B.classList.toggle('bermain',id==='main');jadwal();};

/* --- mesin pas layar --- */
let raf=0,tLast=0,tTimer=0;
function jadwal(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;pas();});}
function tunda(){const n=Date.now();if(n-tLast>120){tLast=n;jadwal();}else{clearTimeout(tTimer);tTimer=setTimeout(()=>{tLast=Date.now();jadwal();},130);}}
function pas(){
 if(!B.classList.contains('bermain'))return;
 const m=$$('main'),j=$$('jalur'),K=$$('kls');
 const ada=!!(K&&j.contains(K));
 m.classList.toggle('adaKls',ada);m.classList.toggle('tanpaKls',!ada);
 if(!ada){pasPapan(j);return;}
 pasPanggung(j,K);pasPanel(K);
}

/* sheeva (Luar Angkasa) dan catur: papan dihitung dari ruang yang tersedia agar pas di tengah layar */
const POT=matchMedia('(max-aspect-ratio:10/11) and (max-width:700px)');
function pasPapan(j){
 const pw=j.querySelector('.pwrap'),sbx=j.querySelector('.sbx'),sv=j.querySelector('svg.chs');
 if(pw&&sbx){
  if(POT.matches){pw.style.width='';return;}
  const sdk=sbx.querySelector('.sdk'),sw=sdk?sdk.offsetWidth:172,aw=sbx.clientWidth,ah=sbx.clientHeight;
  const w=Math.floor(Math.min(ah*1.09,aw-sw-14));if(w>120)pw.style.width=w+'px';
 }
 if(sv&&j.classList.contains('ch')){
  if(POT.matches){sv.style.width='';sv.style.height='';sv.style.maxWidth='';return;}
  const cs=getComputedStyle(j),aw=j.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=j.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  const z=Math.floor(Math.min(ah,aw-2*Math.max(150,aw*.2)-20));
  if(z>120){sv.style.width=z+'px';sv.style.height=z+'px';sv.style.maxWidth='none';sv.style.maxHeight='none';}
 }
}
function pasPanggung(j,K){
 K.style.width='';
 const cs=getComputedStyle(j),aw=j.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=j.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 if(aw<50||ah<50)return;
 let w=aw;K.style.width=w+'px';
 for(let i=0;i<7;i++){
  const h=K.offsetHeight;
  if(h<=ah+0.5&&(i>0||w<=aw))break;
  const nw=Math.max(180,Math.floor(w*ah/h));
  if(nw===w)break;w=nw;K.style.width=w+'px';
 }
 /* jika terlalu kecil dari tinggi tersedia, biarkan memenuhi lebar (tidak diperbesar melebihi lebar kolom) */
}
const SEL='.rpan.cq,.mq,.pzq,.phq,.fsq,.bkq,.kq,.pqq,.rpan';
function pasPanel(K){
 const sc=K.classList.contains('kelas')?K:K.querySelector('.kelas');if(!sc)return;
 K.querySelectorAll(SEL).forEach(p=>{
  const cs=getComputedStyle(p);if(cs.position!=='absolute')return;
  p.style.scale='';
  p.style.transformOrigin=(cs.bottom!=='auto'&&cs.top==='auto')?'50% 100%':'50% 0%';
  const R=sc.getBoundingClientRect();
  let s=1;
  for(let i=0;i<5;i++){
   const r=p.getBoundingClientRect(),ov=Math.max(r.bottom-(R.bottom-2),0)+Math.max((R.top+2)-r.top,0);
   const ovx=Math.max(r.right-(R.right-2),0)+Math.max((R.left+2)-r.left,0);
   if(ov<1&&ovx<1)break;
   const f=Math.min(ov>=1?(r.height-ov)/r.height:1,ovx>=1?(r.width-ovx)/r.width:1);
   s=Math.max(.45,s*Math.max(.5,f));p.style.scale=String(s);
   if(s<=.45)break;
  }
 });
}
const jl=$$('jalur');
if(window.MutationObserver)new MutationObserver(tunda).observe(jl,{childList:true,subtree:true,characterData:true});
addEventListener('resize',jadwal);addEventListener('orientationchange',()=>setTimeout(jadwal,250));
if(window.visualViewport)visualViewport.addEventListener('resize',jadwal);
if(window.ResizeObserver)new ResizeObserver(jadwal).observe(jl);
})();
/* ===== AKHIR BLOK: JS_LAYAR_PAS ===== */
