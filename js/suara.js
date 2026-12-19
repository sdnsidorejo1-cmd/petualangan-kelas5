
/* ===== BLOK: JS_SUARA (efek suara semua permainan, dibuat langsung oleh browser, tanpa file audio) ===== */
(function(){
const AC=window.AudioContext||window.webkitAudioContext;
let ctx=null,out=null,nb=null,bisu=false,aktif=0;const gap={};
try{bisu=localStorage.getItem('pk5_bisu')==='1';}catch(e){}
const rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- Mesin suara ---------- */
function ac(){
 if(!AC)return null;
 if(!ctx){try{ctx=new AC();const k=ctx.createDynamicsCompressor();out=ctx.createGain();out.gain.value=.8;out.connect(k);k.connect(ctx.destination);
  nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}catch(e){ctx=null;return null;}}
 if(ctx.state==='suspended'){try{ctx.resume();}catch(e){}}
 return ctx;}
function env(g,t,a,dur,v,s){const p=g.gain;a=Math.min(a,dur*.5);p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(v,t+a);if(s)p.setValueAtTime(v,t+dur*.8);p.exponentialRampToValueAtTime(.0001,t+dur);}
function hidup(dur){aktif++;setTimeout(()=>{aktif--;},(dur+.2)*1000);}
/* nada: frekuensi, lama; o = {t:jenis, v:volume, to:frekuensi akhir, at:tunda, a:attack, s:tahan} */
function nd(f,dur,o){o=o||{};if(aktif>50)return;const c=ac();if(!c)return;const t=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain();
 os.type=o.t||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(o.to,20),t+dur);
 env(g,t,o.a||.006,dur,o.v||.12,o.s);os.connect(g);g.connect(out);hidup(dur+(o.at||0));os.start(t);os.stop(t+dur+.05);}
/* desis (noise): f=jenis filter, fq=frekuensi, to=frekuensi akhir, q */
function ns(dur,o){o=o||{};if(aktif>50)return;const c=ac();if(!c)return;const t=c.currentTime+(o.at||0),s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
 s.buffer=nb;s.loop=true;f.type=o.f||'bandpass';f.frequency.setValueAtTime(o.fq||1000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(Math.max(o.to,30),t+dur);f.Q.value=o.q||1;
 env(g,t,o.a||.01,dur,o.v||.1,o.s);s.connect(f);f.connect(g);g.connect(out);hidup(dur+(o.at||0));s.start(t,Math.random()*.5);s.stop(t+dur+.05);}

/* ---------- Daftar efek ---------- */
const X={};
/* antarmuka */
X.klik=()=>nd(900,.04,{t:'square',v:.04});
X.pilih=()=>nd(520,.07,{t:'triangle',v:.09,to:760});
X.mulai=()=>{[0,.22,.44].forEach(a=>nd(523,.14,{t:'square',v:.05,at:a}));nd(1047,.45,{t:'square',v:.06,at:.66});nd(1047,.45,{t:'triangle',v:.08,at:.66});};
X.soal=()=>{nd(784,.09,{v:.05});nd(1175,.14,{v:.05,at:.08});};
X.hasil=()=>[523,659,784,1047].forEach((f,i)=>nd(f,.2,{t:'triangle',v:.1,at:i*.11}));
X.juara=()=>{[523,659,784,1047].forEach((f,i)=>{nd(f,.22,{t:'square',v:.05,at:i*.14});nd(f,.22,{t:'triangle',v:.09,at:i*.14});});[1047,1319,1568].forEach(f=>nd(f,.8,{t:'triangle',v:.08,at:.56}));nd(1047,.8,{t:'square',v:.05,at:.56});X.sorak();};
X.kalah=()=>[392,349,311,262].forEach((f,i)=>nd(f,.3,{t:'sawtooth',v:.05,at:i*.22}));
X.tik=()=>nd(1200,.05,{t:'square',v:.05});
X.peluit=()=>{nd(2600,.16,{v:.08});nd(2660,.16,{v:.08});nd(2600,.5,{v:.08,at:.22});nd(2660,.5,{v:.08,at:.22});};
X.sorak=()=>{ns(1.5,{fq:1400,q:.6,v:.11,a:.35});ns(1.5,{fq:2600,q:.8,v:.05,a:.4});};
X.tring=()=>nd(1760,.2,{v:.04});
X.koin=()=>{nd(988,.07,{t:'square',v:.05});nd(1319,.3,{t:'square',v:.05,at:.07});};
X.bintang=()=>[1047,1319,1568,2093].forEach((f,i)=>nd(f,.25,{t:'triangle',v:.08,at:i*.07}));
X.buka=()=>{nd(600,.08,{t:'triangle',v:.1,to:1100});ns(.06,{f:'highpass',fq:3000,v:.05});};

/* benar dan salah, disesuaikan dengan isi tiap permainan */
const BENAR={
 def(){nd(880,.12);nd(1320,.2,{at:.09});},
 mobil(){[0,.22].forEach(a=>{nd(440,.16,{t:'square',v:.05,at:a});nd(554,.16,{t:'square',v:.05,at:a});});},
 jet(){nd(1500,.28,{v:.09,to:1480});nd(1500,.28,{v:.04,at:.18});},
 lari(){nd(2700,.15,{v:.07});nd(2740,.15,{v:.07});},
 pohon(){nd(300,.14,{v:.14,to:620});nd(900,.08,{v:.05,at:.12,to:1300});},
 kerupuk(){ns(.07,{f:'highpass',fq:3500,v:.16});ns(.06,{f:'highpass',fq:2500,v:.12,at:.06});},
 piring(){nd(2200,.28,{v:.07});nd(3300,.18,{v:.05,at:.02});},
 petualangan(){X.koin();},
 pancasila(){[523,1047,1568].forEach(f=>nd(f,.7,{v:.06}));},
 capit(){[660,880,1320].forEach((f,i)=>nd(f,.1,{t:'square',v:.05,at:i*.07}));},
 basket(){nd(1175,.15,{t:'triangle',v:.09});nd(1568,.25,{t:'triangle',v:.09,at:.08});},
 ikan(){for(let k=0;k<3;k++)nd(420+k*60,.09,{v:.08,to:900+k*100,at:k*.08});},
 panah(){nd(1200,.3,{t:'triangle',v:.1});nd(1800,.2,{t:'triangle',v:.05,at:.03});},
 sheeva(){nd(600,.05,{t:'square',v:.05});nd(1200,.16,{t:'square',v:.05,to:1900,at:.05});},
 sambung(){nd(1046,.35,{v:.08});nd(1568,.3,{v:.05,at:.02});},
 tebak(){nd(1046,.35,{v:.08});nd(1568,.3,{v:.05,at:.02});},
 catur(){nd(700,.14,{t:'triangle',v:.09});nd(1050,.2,{t:'triangle',v:.07,at:.08});},
 pvz(){nd(1318,.15,{t:'triangle',v:.08});nd(1760,.25,{t:'triangle',v:.07,at:.07});}
};
const SALAH={
 def(){nd(180,.3,{t:'sawtooth',v:.08,to:120});},
 mobil(){ns(.5,{fq:1800,to:700,q:4,v:.18});},
 jet(){[0,.16,.32].forEach((a,i)=>nd(i%2?600:900,.13,{t:'square',v:.05,at:a}));},
 lari(){nd(900,.3,{v:.08,to:200});ns(.1,{f:'lowpass',fq:400,v:.2,at:.3});nd(110,.12,{v:.2,to:50,at:.3});},
 pohon(){nd(110,.22,{v:.3,to:55});ns(.1,{f:'lowpass',fq:400,v:.15});},
 kerupuk(){nd(200,.4,{v:.12,to:520});nd(520,.3,{v:.1,to:180,at:.3});},
 piring(){for(let k=0;k<6;k++)nd(rnd(2000,4200),.07,{t:'triangle',v:.05,at:k*.05+rnd(0,.02)});ns(.12,{f:'highpass',fq:3000,v:.06});},
 petualangan(){nd(150,.15,{t:'square',v:.08,to:80});ns(.06,{f:'lowpass',fq:600,v:.1});},
 pancasila(){nd(110,.9,{v:.22});nd(165,.9,{v:.12});ns(.3,{f:'lowpass',fq:300,v:.12});},
 capit(){nd(330,.45,{t:'square',v:.06,to:110});},
 basket(){nd(150,.5,{t:'sawtooth',v:.1});nd(155,.5,{t:'sawtooth',v:.08});},
 ikan(){nd(400,.25,{v:.12,to:150});},
 panah(){nd(90,.25,{v:.3,to:45});ns(.08,{f:'lowpass',fq:500,v:.1});},
 sheeva(){nd(900,.4,{t:'sawtooth',v:.06,to:120});},
 sambung(){nd(180,.3,{t:'sawtooth',v:.08,to:120});},
 tebak(){nd(180,.3,{t:'sawtooth',v:.08,to:120});},
 catur(){nd(160,.12,{t:'triangle',v:.25,to:90});ns(.05,{f:'lowpass',fq:900,v:.1});},
 pvz(){nd(200,.28,{t:'sawtooth',v:.07,to:110});}
};
X.benar=k=>(BENAR[k]||BENAR.def)();
X.salah=k=>(SALAH[k]||SALAH.def)();

/* lomba dan gerak */
X.mesin=()=>{nd(70,1.4,{t:'sawtooth',v:.07,to:230,a:.08});nd(35,1.4,{t:'square',v:.05,to:115,a:.08});ns(1.4,{f:'lowpass',fq:300,to:900,v:.12,a:.1});};
X.jetMesin=()=>{ns(1.5,{fq:500,to:3000,q:.7,v:.2,a:.25});nd(180,1.4,{t:'sawtooth',v:.04,to:520});};
X.langkahLari=()=>{for(let k=0;k<8;k++){ns(.06,{f:'lowpass',fq:rnd(300,420),v:.15,at:k*.19});nd(rnd(110,140),.05,{v:.07,to:70,at:k*.19});}};
X.langkah=()=>{ns(.06,{f:'lowpass',fq:rnd(300,420),v:.15});nd(rnd(110,140),.05,{v:.07,to:70});};
X.lompat=()=>{nd(320,.12,{v:.08,to:720});nd(200,.06,{t:'triangle',v:.1,to:110,at:.15});};
X.kocok=()=>{for(let i=0;i<12;i++){ns(.05,{fq:rnd(1800,3200),q:3,v:.12,at:i*.09+rnd(0,.03)});nd(rnd(200,340),.04,{t:'triangle',v:.05,at:i*.09});}};
X.daduMendarat=()=>{nd(180,.12,{v:.18,to:90});ns(.05,{f:'lowpass',fq:900,v:.1});};
X.roketNaik=()=>{ns(.9,{fq:300,to:3200,q:.8,v:.16,a:.2});nd(160,.9,{t:'sawtooth',v:.05,to:900});};
X.roketTurun=()=>{ns(.9,{fq:3000,to:250,q:.8,v:.14,a:.05});nd(800,.9,{t:'sawtooth',v:.05,to:90});};
X.klaim=()=>{ns(.1,{f:'highpass',fq:3000,v:.12});nd(1800,.25,{t:'triangle',v:.07});nd(2700,.2,{t:'triangle',v:.05,at:.04});nd(1800,.25,{t:'triangle',v:.06,at:.12});};
X.rampas=()=>{nd(500,.12,{t:'square',v:.05,to:250});nd(400,.14,{t:'square',v:.05,to:180,at:.14});};
/* catur */
X.geser=()=>ns(.22,{fq:900,q:.8,v:.05,a:.05});
X.tok=()=>{nd(320,.07,{t:'triangle',v:.2,to:140});ns(.04,{f:'lowpass',fq:1800,v:.12});};
X.tangkap=()=>{X.tok();ns(.25,{f:'highpass',fq:1800,v:.1,at:.04});nd(120,.25,{v:.15,to:50,at:.03});nd(900,.1,{t:'triangle',v:.06,at:.02});};
X.jatuh=()=>{for(let k=0;k<7;k++)nd(rnd(700,1100),.03,{t:'square',v:.04,at:k*.045});nd(700,.5,{v:.07,to:150,at:.25});nd(160,.3,{v:.2,to:50,at:.55});ns(.2,{f:'lowpass',fq:500,v:.15,at:.55});};
/* kerupuk dan lomba makan */
X.ayun=()=>ns(.3,{fq:700,to:1400,q:1,v:.05,a:.1});
X.krenyes=()=>{ns(.07,{f:'highpass',fq:3500,v:.2});ns(.06,{f:'highpass',fq:2500,v:.16,at:.06});ns(.05,{fq:1800,q:2,v:.12,at:.11});};
X.kunyah=()=>{for(let k=0;k<3;k++){ns(.09,{fq:900,q:1.4,v:.13,at:k*.14});nd(150,.07,{v:.07,to:90,at:k*.14});}};
X.telan=()=>nd(220,.14,{v:.1,to:90});
X.sendok=()=>{nd(3000,.12,{v:.05});nd(4300,.08,{v:.04,at:.02});};
X.geserPiring=()=>{ns(.24,{fq:600,q:1,v:.05,a:.05});nd(2400,.08,{v:.03,at:.2});};
X.aam=()=>nd(300,.12,{v:.05,to:420});
/* menanam pohon */
X.siram=()=>{ns(1.8,{fq:2600,q:.7,v:.06,a:.2});for(let k=0;k<9;k++)nd(rnd(600,1500),.07,{v:.04,to:rnd(900,1800),at:k*.2+rnd(0,.1)});};
X.tumbuh=()=>[392,494,587,740,988].forEach((f,i)=>nd(f,.2,{t:'triangle',v:.07,at:i*.08}));
/* mesin capit */
X.motor=d=>{d=d||.7;nd(130,d,{t:'sawtooth',v:.03,a:.05,s:1});nd(260,d,{t:'square',v:.012,a:.05,s:1});};
X.klakBuka=()=>{nd(1100,.05,{t:'square',v:.06});ns(.05,{f:'highpass',fq:2500,v:.08});};
X.jepit=()=>{nd(220,.1,{t:'square',v:.1,to:110});ns(.06,{f:'lowpass',fq:900,v:.12});};
X.jatuhHadiah=()=>{nd(900,.5,{v:.06,to:250});nd(100,.12,{v:.25,to:50,at:.5});};
X.pop=()=>nd(700,.1,{v:.08,to:1300});
/* basket */
X.pantul=()=>{nd(170,.14,{v:.3,to:70});ns(.03,{f:'lowpass',fq:500,v:.1});};
X.pantulKecil=()=>{nd(190,.1,{v:.14,to:90});};
X.decit=()=>{nd(1800,.05,{t:'square',v:.03});nd(2100,.05,{t:'square',v:.03,at:.07});};
X.lemparBola=()=>ns(.35,{fq:700,to:1600,q:1,v:.05,a:.1});
X.swish=()=>ns(.4,{f:'highpass',fq:3500,v:.1,a:.04});
X.ring=()=>{nd(1250,.4,{t:'triangle',v:.12});nd(1900,.3,{t:'triangle',v:.06});ns(.05,{f:'highpass',fq:2500,v:.1});};
/* panah */
X.tarik=()=>{ns(.55,{fq:700,to:1100,q:3,v:.04,a:.2});nd(110,.55,{t:'sawtooth',v:.025,to:190,a:.3});};
X.twang=()=>{nd(196,.55,{t:'sawtooth',v:.09,to:170});nd(392,.4,{t:'triangle',v:.07,to:350});};
X.desing=()=>ns(.5,{fq:1500,to:3600,q:1.5,v:.1,a:.05});
X.tancap=()=>{nd(130,.16,{v:.35,to:55});ns(.08,{f:'lowpass',fq:900,v:.16});};
X.tancapKuat=()=>{X.tancap();ns(.22,{fq:2400,q:1,v:.12,at:.02});nd(70,.35,{v:.3,to:35,at:.02});};
/* pancasila */
X.peti=()=>{nd(180,.35,{t:'sawtooth',v:.03,to:420,a:.15});for(let k=0;k<3;k++)nd(1318+k*260,.2,{t:'triangle',v:.06,at:.3+k*.06});};
X.bomPop=()=>nd(420,.1,{v:.12,to:900});
X.sumbu=()=>{ns(.85,{f:'highpass',fq:4500,v:.08,a:.05});for(let k=0;k<5;k++)nd(1400+k*80,.04,{t:'square',v:.04,at:k*.17});};
X.lemparBom=()=>ns(.78,{fq:400,to:1400,q:1,v:.08,a:.3});
X.ledakan=sc=>{sc=typeof sc==='number'?sc:1;ns(1.1,{f:'lowpass',fq:1400,to:90,v:.5*sc,a:.005});nd(75,.9,{v:.45*sc,to:28});ns(.12,{f:'highpass',fq:1200,v:.25*sc});};
X.aduh=()=>nd(520,.28,{t:'sawtooth',v:.07,to:190});
/* memancing */
X.splash=()=>{ns(.45,{fq:1800,to:600,q:.8,v:.22,a:.01});for(let k=0;k<3;k++)nd(rnd(500,900),.08,{v:.06,to:rnd(900,1400),at:.05+k*.07});};
const LANGKA={'#94a3b8':[660],'#38bdf8':[784,988],'#a855f7':[784,988,1319],'#f59e0b':[784,988,1319,1568,2093]};
X.langka=c=>{const a=LANGKA[c]||[660];a.forEach((f,i)=>nd(f,i===a.length-1?.4:.12,{t:'triangle',v:.09,at:i*.08}));};
X.tarikIkan=()=>ns(.35,{fq:800,to:2500,q:1,v:.08,a:.05});
X.lepasIkan=()=>{nd(900,.5,{v:.07,to:200});X.splash();};
/* luar angkasa belum perlu efek lain, memakai kocok, lompat, roket */
/* Learn Or Die */
X.tanam=()=>{nd(260,.1,{v:.14,to:130});ns(.12,{f:'lowpass',fq:700,v:.12});};
X.api=()=>{ns(.8,{fq:500,to:1800,q:.6,v:.22,a:.05});nd(90,.7,{t:'sawtooth',v:.07,to:60});};
X.pea=()=>nd(880,.07,{v:.09,to:380});
X.es=()=>{nd(1900,.09,{t:'triangle',v:.07,to:1200});nd(2600,.1,{t:'triangle',v:.04,at:.04});};
X.zombi=()=>{nd(110,.9,{t:'sawtooth',v:.06,to:70,a:.12});nd(116,.9,{t:'sawtooth',v:.04,to:72,a:.12});ns(.9,{f:'lowpass',fq:400,v:.05});};
X.raung=()=>{nd(70,1.4,{t:'sawtooth',v:.12,to:38,a:.1});nd(74,1.4,{t:'square',v:.05,to:40,a:.1});ns(1.2,{f:'lowpass',fq:500,v:.15});};
X.zombiMati=()=>{nd(150,.45,{t:'sawtooth',v:.06,to:40});nd(90,.2,{v:.2,to:40,at:.35});};
X.gigit=()=>{ns(.1,{fq:700,q:1.5,v:.1});nd(110,.1,{t:'square',v:.04});};
X.mesinPotong=()=>{ns(.9,{fq:400,to:900,q:1.2,v:.12,a:.05});nd(95,.9,{t:'sawtooth',v:.06,to:160});};
X.matahari=()=>{nd(1568,.18,{t:'triangle',v:.08});nd(2093,.25,{t:'triangle',v:.07,at:.07});};

/* ---------- Pemutar ---------- */
function snd(nm,a){if(bisu)return;try{if(!ac()||ctx.state!=='running')return;const f=X[nm];if(f)f(a);}catch(e){}}
function sndGap(nm,ms,a){const w=performance.now();if(gap[nm]&&w-gap[nm]<ms)return;gap[nm]=w;snd(nm,a);}
function nanti(ms,nm,a){const s0=S;setTimeout(()=>{if(S!==s0||(s0&&s0.tutup))return;snd(nm,a);},ms);}
window.suaraGame={main:snd};

/* tombol bisu */
const tb=document.createElement('button');tb.id='btnSuara';tb.type='button';
tb.style.cssText='position:fixed;top:calc(6px + env(safe-area-inset-top,0px));right:8px;z-index:50;font:inherit;font-size:20px;line-height:1;width:44px;height:44px;border-radius:50%;border:2px solid #cbd5e1;background:#fff;box-shadow:0 3px 0 rgba(15,23,42,.2);cursor:pointer;padding:0';
function tampilBisu(){tb.textContent=bisu?'🔇':'🔊';tb.title=bisu?'Nyalakan suara':'Matikan suara';tb.setAttribute('aria-label',tb.title);}
tb.onclick=()=>{bisu=!bisu;try{localStorage.setItem('pk5_bisu',bisu?'1':'0');}catch(e){}tampilBisu();if(!bisu){ac();snd('pilih');}};
tampilBisu();document.body.appendChild(tb);
['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,()=>{if(!bisu)ac();},{passive:true,capture:true}));

/* ---------- Pembungkus fungsi lama (kode lama tidak diubah) ---------- */
function bungkus(nama,fn){const asli=window[nama];if(typeof asli!=='function')return;window[nama]=function(){try{fn.apply(this,arguments);}catch(e){}return asli.apply(this,arguments);};}

bungkus('ke',id=>{if(id==='main')snd('mulai');else if(id==='hasil'){if(S&&S.key==='pvz'&&/masuk/i.test(($('pmsg')||{}).textContent||''))return;snd('hasil');}else snd('pilih');});
bungkus('ask',()=>snd('soal'));
bungkus('jawab',i=>{if(!S||!S.q)return;const ok=i===S.q.a;snd(ok?'benar':'salah',S.key);if(ok&&S.key==='ikan')nanti(250,'tarikIkan');});
bungkus('sel',ok=>{if(ok)nanti(200,'koin');});
/* lomba kendaraan dan lari */
bungkus('mvv',(i,pr)=>{const k=S&&S.key;if(k==='mobil')snd('mesin');else if(k==='jet')snd('jetMesin');else if(k==='lari')snd('langkahLari');if(pr>=1){nanti(1450,'peluit');nanti(1500,'sorak');}});
/* menanam pohon */
bungkus('phv',i=>{const p=S&&S.ps&&S.ps[i];if(!p)return;S._tp=S._tp||{};if(p.pos>(S._tp[i]||0))nanti(900,'tumbuh');S._tp[i]=p.pos;});
/* kerupuk */
bungkus('bite',()=>{snd('ayun');nanti(650,'krenyes');nanti(790,'kunyah');});
/* mesin capit */
bungkus('ambil',ok=>{if(!S||!S.ty)return;const dapat=ok&&S.ty.some(t=>!t.g);
 snd('motor',.7);nanti(700,'klakBuka');nanti(1000,'motor',.8);nanti(1950,'jepit');
 if(dapat){nanti(2200,'motor',.8);nanti(3000,'motor',.8);nanti(3800,'klakBuka');nanti(4100,'jatuhHadiah');nanti(4600,'pop');nanti(4950,'koin');nanti(5400,'motor',.6);}
 else{nanti(2200,'motor',.7);nanti(2900,'motor',.6);}});
/* luar angkasa */
bungkus('rollD',()=>{snd('kocok');nanti(1200,'daduMendarat');});
bungkus('hop',(i,a,b)=>{if(b>a&&b-a<=7){for(let k=0;k<b-a;k++)nanti(k*285,'lompat');}else if(b>a)snd('roketNaik');else if(b<a)snd('roketTurun');});
/* catur IPAS */
bungkus('chMove',(a,b,r,c)=>{const tangkap=S&&S.pz&&S.pz[r+','+c];snd('geser');nanti(740,tangkap?'tangkap':'tok');});
bungkus('chFall',()=>snd('jatuh'));
bungkus('chBoom',(x,y,col)=>{if(col==='#a78bfa')snd('bintang');});
(function(){const f=window.chClick;if(typeof f!=='function')return;window.chClick=function(){const a=S&&S.sl?S.sl.join():'';const r=f.apply(this,arguments);try{const b=S&&S.sl?S.sl.join():'';if(b&&b!==a)snd('pilih');}catch(e){}return r;};})();
/* basket */
bungkus('bkShoot',(i,ok)=>{nanti(80,'pantul');nanti(210,'pantul');nanti(320,'decit');nanti(540,'ayun');nanti(610,'lemparBola');
 if(ok){nanti(1640,'swish');nanti(1700,'sorak');nanti(2430,'pantul');nanti(2790,'pantulKecil');}
 else{nanti(1640,'ring');nanti(2550,'pantul');nanti(2890,'pantulKecil');}});
/* memancing ikan */
bungkus('fspl',(x,y,col)=>{sndGap('splash',150);if(LANGKA[col])X.langka(col);else if(col==='#fde047')nanti(120,'koin');});
bungkus('fpop',t=>{t=String(t||'');if(t.charAt(0)==='+'){snd('tarikIkan');nanti(300,'sorak');}else if(/terlepas/i.test(t))snd('lepasIkan');});
/* Learn Or Die */
bungkus('place',t=>{if(t==='c')snd('api');else if(t==='e')snd('ledakan',.6);else snd('tanam');});
bungkus('shoot',(r,c,tx,kind)=>sndGap(kind==='ice'?'es':'pea',90));
bungkus('spawn',t=>{if(t==='x')snd('raung');else sndGap('zombi',900);});
bungkus('mower',()=>snd('mesinPotong'));
bungkus('addSun',()=>sndGap('tring',250));
(function(){const f=window.tickP;if(typeof f!=='function')return;window.tickP=function(){const z=S&&S.pz,was=z&&z.end;const r=f.apply(this,arguments);try{const y=S&&S.pz;if(y&&y.end&&!was){const m=$('pmsg');snd(m&&/menang/i.test(m.textContent)?'juara':'kalah');}}catch(e){}return r;};})();

/* klik tombol biasa */
document.addEventListener('click',e=>{if(bisu)return;const t=e.target;if(!t||!t.closest)return;
 if(t.closest('[data-sun]'))snd('matahari');
 else if(t.closest('.pcd,.pvb,.pvk,.ac,.fkb,#fkD i,#btnSkorSetup'))snd('pilih');
 else if(t.closest('#kgr [data-b],.bd [data-b]'))snd('buka');
},true);

/* ---------- Efek dari perubahan tampilan (untuk permainan yang kodenya tertutup) ---------- */
function baru(m,c){const e=m.target;if(!e.classList||!e.classList.contains(c))return false;return(m.oldValue||'').split(/\s+/).indexOf(c)<0;}
function lepas(m,c){const e=m.target;if(!e.classList||e.classList.contains(c))return false;return(m.oldValue||'').split(/\s+/).indexOf(c)>=0;}
const ptSebelum={};
function aksiKelas(m){const e=m.target,id=e.id||'',k=S&&S.key;if(!k)return;
 /* Lomba Makan Tercepat */
 if(k==='piring'&&e.classList.contains('bust')){
  if(baru(m,'m3ea')){snd('geserPiring');nanti(320,'sendok');}
  if(baru(m,'m3op'))snd('aam');
  if(baru(m,'m3ch'))snd('kunyah');
  if(lepas(m,'m3ch'))snd('telan');
  if(baru(m,'m3no'))snd('sendok');}
 /* Panah Untuk Menang */
 if(k==='panah'){
  if(/^ar\d$/.test(id)){if(baru(m,'shoot')){snd('tarik');nanti(560,'twang');nanti(580,'desing');}
   if(baru(m,'hurt'))snd('tancapKuat');if(baru(m,'hurt2'))snd('tancap');}
  if(id==='pwn'&&baru(m,'on'))snd('juara');}
 /* Petualangan Matematika */
 if(k==='petualangan'&&id==='dcb'){
  if(baru(m,'siap'))snd('tring');
  if(baru(m,'kocok'))for(let q=0,t=0;q<14;q++){t+=70+q*9;nanti(t-70,'klik');if(q%2)nanti(t-60,'kocokKecil');}
  if(baru(m,'mendarat'))snd('daduMendarat');}
 if(id==='ptpop'||id==='mkpop'){if(baru(m,'m3go')){const t=e.textContent||'';if(/kastil|menang/i.test(t))snd('juara');else if(/\+10/.test(t))snd('koin');}}
 /* Cepat Menjawab Soal Pancasila */
 if(k==='pancasila'){
  if(e.classList.contains('pqb')&&baru(m,'amb'))snd('peti');
  if(e.classList.contains('pqbin')){if(baru(m,'pop'))snd('bomPop');if(baru(m,'warn'))snd('sumbu');}
  if(id==='pqfl'&&baru(m,'go'))snd('ledakan');
  if(/^pqp\d$/.test(id)&&baru(m,'hit'))snd('aduh');
  if(id==='pqwn'&&baru(m,'on'))snd(/SERI/.test(($('pqwb')||{}).textContent||'')?'hasil':'juara');}
 /* Menanam Pohon */
 if(k==='pohon'&&e.classList.contains('wtr')&&baru(m,'on'))snd('siram');
 /* Learn Or Die */
 if(k==='pvz'&&e.classList.contains('zbx')){if(baru(m,'die'))sndGap('zombiMati',120);if(baru(m,'eat'))sndGap('gigit',700);}}
X.kocokKecil=()=>nd(rnd(200,340),.04,{t:'triangle',v:.05});
function aksiTeks(el){const id=el.id||'',k=S&&S.key;if(!k)return;
 if(id==='stS'){const t=el.textContent||'';
  if(/klaim/i.test(t))snd('klaim');else if(/-5 poin/.test(t))snd('rampas');else if(t.indexOf('⭐')>=0)snd('bintang');}
 if(k==='petualangan'&&/^x3pn\d$/.test(id)){const v=parseInt(el.textContent,10)||0,p=ptSebelum[id];ptSebelum[id]=v;if(p!==undefined&&v>p)sndGap('langkah',90);}
 if(k==='pancasila'&&el.classList.contains('qq')){const t=el.textContent||'';if(/Lempar bom/i.test(t)){nanti(900,'ayun');nanti(1560,'lemparBom');}}}
const mo=new MutationObserver(ms=>{if(bisu||!S)return;for(const m of ms){try{
 if(m.type==='attributes')aksiKelas(m);
 else{const el=m.target.nodeType===3?m.target.parentElement:m.target;if(el)aksiTeks(el);}}catch(e){}}});
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});

/* ---------- Penghitung waktu (permainan berwaktu: basket, ikan, lomba makan, pancasila) ---------- */
let tikTerakhir=-1;
setInterval(()=>{if(bisu||!S||!S.wk||!$('main').classList.contains('on'))return;
 const sisa=Math.ceil((S.wk-Date.now())/1000);
 if(sisa<=10&&sisa>0&&!S.tutup&&sisa!==tikTerakhir){tikTerakhir=sisa;snd('tik');}
 if(sisa<=0&&!S._bunyi&&Date.now()-S.wk<2000){S._bunyi=1;snd('peluit');}},250);
})();
/* ===== AKHIR BLOK: JS_SUARA ===== */
