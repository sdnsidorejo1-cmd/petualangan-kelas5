
/* ===== BLOK: JS_3GAME (Lomba Makan Tercepat, Panah Untuk Menang, Petualangan Matematika) ===== */
(function(){
const hd=(id,x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')" clip-path="url(#hdc)"><use href="#'+id+'" width="240" height="340"/></g>';
const SK='#f2b98d';
const hdp=(id,x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')" clip-path="url(#'+(id==='s-boy'?'hdb':'hdc')+')"><use href="#'+id+'" width="240" height="340"/></g>';
// badan pemanah (menghadap kanan), warna baju = currentColor
const ARB='<ellipse cx="170" cy="332" rx="120" ry="8" fill="#0003"/>'
+'<g transform="rotate(-22 118 150)"><rect x="98" y="100" width="28" height="90" rx="9" fill="#8b5a2b" stroke="#5b3a1e" stroke-width="3"/><path d="M106 100l-5-26M112 100v-30M120 100l5-26" stroke="#e5e7eb" stroke-width="4" stroke-linecap="round"/><path d="M99 78l4 8M110 74l4 8M122 78l4 8" stroke="#ef4444" stroke-width="5"/></g>'
+'<path d="M138 232L92 306" stroke="'+SK+'" stroke-width="26" stroke-linecap="round"/><path d="M89 300L80 322" stroke="#fff" stroke-width="22" stroke-linecap="round"/><ellipse cx="76" cy="326" rx="30" ry="12" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M48 330H104" stroke="#2563eb" stroke-width="5"/>'
+'<path d="M192 232L248 306" stroke="'+SK+'" stroke-width="26" stroke-linecap="round"/><path d="M250 300L258 322" stroke="#fff" stroke-width="22" stroke-linecap="round"/><ellipse cx="262" cy="326" rx="30" ry="12" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M234 330H290" stroke="#2563eb" stroke-width="5"/>'
+'<path d="M116 188H220L240 252H186L166 232L146 252H100z" fill="currentColor"/><path d="M116 188H220L240 252H186L166 232L146 252H100z" fill="#0005"/>'
+'<path d="M118 126Q168 108 216 126L226 198Q168 214 112 198z" fill="currentColor"/><path d="M118 126Q168 108 216 126L226 198Q168 214 112 198z" fill="url(#sh)"/>'
+'<path d="M146 118L168 146L192 118" fill="#fff" stroke="#e5e7eb" stroke-width="3"/>'
+'<path d="M150 142L124 138" stroke="currentColor" stroke-width="26" stroke-linecap="round"/><path d="M124 138L190 136" stroke="'+SK+'" stroke-width="18" stroke-linecap="round"/><circle cx="192" cy="136" r="11" fill="'+SK+'"/>'
+'<path d="M206 140L262 136" stroke="currentColor" stroke-width="28" stroke-linecap="round"/><path d="M260 136L314 133" stroke="'+SK+'" stroke-width="19" stroke-linecap="round"/><rect x="262" y="125" width="12" height="22" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'
+'<path d="M298 38Q362 134 298 230" fill="none" stroke="#5b3a1e" stroke-width="15" stroke-linecap="round"/><path d="M298 38Q362 134 298 230" fill="none" stroke="#b9793a" stroke-width="8" stroke-linecap="round"/>'
+'<path d="M298 38L192 136L298 230" fill="none" stroke="#f8fafc" stroke-width="3"/>'
+'<circle cx="320" cy="134" r="12" fill="'+SK+'"/>';
const SYM='<clipPath id="hdc"><path d="M0 0H240V150Q240 200 120 200Q0 200 0 150z"/></clipPath><clipPath id="hdb"><path d="M0 0H240V120Q240 182 120 182Q0 182 0 120z"/></clipPath>'
+'<symbol id="s-plk" viewBox="0 0 44 30"><ellipse cx="22" cy="26" rx="20" ry="3" fill="#000" opacity=".3"/><ellipse cx="22" cy="17" rx="20" ry="10" fill="url(#pt)" stroke="#94a3b8"/><ellipse cx="22" cy="16" rx="13" ry="6" fill="#fff" stroke="#e2e8f0"/></symbol>'
+'<symbol id="s-archL" viewBox="0 0 340 340">'+ARB+hd('s-boy',72,4,.66)+'</symbol>'
+'<symbol id="s-archP" viewBox="0 0 340 340">'+ARB+hd('s-girl',72,4,.66)+'</symbol>'
+'<symbol id="s-arw" viewBox="0 0 200 24"><path d="M12 12H188" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/><path d="M186 3L200 12L186 21z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/><path d="M0 2L22 11L22 13L0 22L8 12z" fill="currentColor"/><path d="M10 12H46" stroke="currentColor" stroke-width="3" opacity=".5"/></symbol>';
document.querySelector('body>svg defs').insertAdjacentHTML('beforeend',SYM);

const por=ik=>'<svg viewBox="46 12 148 172"><use href="#'+(ik==='s-pr'?'s-girl':'s-boy')+'" width="240" height="340"/></svg>';
const kaos=c=>'<svg viewBox="0 0 48 44"><path d="M14 4L3 12L10 21L14 18V41H34V18L38 21L45 12L34 4Q24 12 14 4z" fill="'+c+'" stroke="#0006" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 4Q24 12 34 4" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="24" cy="26" r="3.5" fill="#fff" opacity=".7"/></svg>';
const nm9=(s,n)=>esc(String(s).slice(0,n||12));
const rn0=seed=>{let z=seed;return()=>(z=z*16807%2147483647)/2147483647;};
const star=(cx,cy,R,r,n)=>{let d='';for(let k=0;k<n*2;k++){const a=Math.PI/n*k-Math.PI/2,m=k%2?r:R;d+=(k?'L':'M')+(cx+m*Math.cos(a)).toFixed(1)+' '+(cy+m*Math.sin(a)).toFixed(1);}return d+'z';};
const bindOv=()=>{S.ov=$('kls');S.ovHide=0;S.ov.addEventListener('click',e=>{const b=e.target.closest('.qo [data-i]');if(b&&S.cb&&!S.kunci)jawab(+b.dataset.i);});$('soal').textContent='';$('opsi').innerHTML='';$('info').textContent='';};
const popAt=(id,txt,col,x,y)=>{const e=$(id);e.textContent=txt;e.style.color=col||'#fde047';if(x!=null){e.style.left=x+'cqw';e.style.top=y+'cqw';}e.classList.remove('m3go');void e.offsetWidth;e.classList.add('m3go');};
const kls=k=>'<div class="kelas mdv" id="kls">'+k+'</div>';

/* ================= PILIH PEMAIN (halaman setup) ================= */
const VIS=['piring','panah','petualangan','pancasila','basket','ikan','sambung','tebak'];
function vis(){let b=$('pilihVis');if(!b){$('barisPemain').insertAdjacentHTML('beforebegin','<div id="pilihVis"></div>');b=$('pilihVis');}
 const on=VIS.indexOf(kunciGame)>=0;$('barisPemain').dataset.vis=on?'1':'0';if(!on){b.innerHTML='';return;}
 const n=+$('jmlPemain').value;let h='';
 for(let i=0;i<n;i++){const ik=$('pi'+i).value,w=$('pw'+i).value;
  h+='<div class="pv"><b>Pemain '+(i+1)+' · pilih pemain dan warna baju</b><div class="pvg">'+KID.map(k=>'<button type="button" class="pvb'+(ik===k[1]?' on':'')+'" data-pi="'+i+'" data-v="'+k[1]+'">'+por(k[1])+'<span>'+k[0]+'</span></button>').join('')+'</div><div class="pvw">'+WARNA.map(c=>'<button type="button" class="pvk'+(w===c[1]?' on':'')+'" data-pw="'+i+'" data-v="'+c[1]+'" title="'+c[0]+'">'+kaos(c[1])+'</button>').join('')+'</div></div>';}
 b.innerHTML=h;}
const _bp=barisPemain;barisPemain=function(){_bp();if(VIS.indexOf(kunciGame)>=0){const n=+$('jmlPemain').value;for(let i=1;i<n;i++)if(i%2)$('pi'+i).value='s-pr';}vis();};
$('jmlPemain').onchange=barisPemain;
document.addEventListener('click',e=>{const b=e.target.closest('#pilihVis [data-pi],#pilihVis [data-pw]');if(!b)return;
 if(b.dataset.pi!==undefined)$('pi'+b.dataset.pi).value=b.dataset.v;else $('pw'+b.dataset.pw).value=b.dataset.v;vis();});
const _b17=bukaSetup;bukaSetup=function(k){_b17(k);vis();};

/* ================= 15. LOMBA MAKAN TERCEPAT ================= */
function bgM(){const rn=rn0(21);let tr='',cr='',fl='',bn='',st='';
 for(let k=0;k<12;k++)tr+='<circle cx="'+(k*140+rn()*60).toFixed(0)+'" cy="'+(150+rn()*90).toFixed(0)+'" r="'+(90+rn()*50).toFixed(0)+'" fill="'+(k%2?'#2f9e44':'#43b05a')+'"/>';
 const kid=(x,y,c)=>'<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+')"><path d="M-22 6L-34 -26M22 6L34 -26" stroke="#f2b98d" stroke-width="7" stroke-linecap="round"/><rect x="-22" y="4" width="44" height="52" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M0 6l-5 9 5 26 5-26z" fill="#dc2626"/><circle cy="-12" r="21" fill="#f2b98d"/><path d="M-21 -14Q-18 -36 0 -34Q20 -36 21 -14Q10 -26 -21 -14z" fill="'+c+'"/><circle cx="-8" cy="-10" r="2.6" fill="#1f1308"/><circle cx="8" cy="-10" r="2.6" fill="#1f1308"/><path d="M-6 0Q0 6 6 0" stroke="#9a3412" stroke-width="2.5" fill="none"/></g>';
 const hc=['#2a1a0e','#5b3a1e','#111827','#7c4a1e'];
 for(let r=0;r<2;r++)for(let k=0;k<12;k++){const x=r*26+20+k*48+rn()*8;if(x>610&&x<1000)continue;cr+=kid(x,380+r*46,hc[(k+r)%4]);}
 for(let k=0;k<26;k++){const x=k*64,y=70+Math.sin(Math.PI*k/25)*46;bn+='<path d="M'+x+' '+y.toFixed(0)+'L'+(x+44)+' '+(y+6).toFixed(0)+'L'+(x+22)+' '+(y+54).toFixed(0)+'z" fill="'+['#ef4444','#facc15','#3b82f6','#22c55e','#f472b6'][k%5]+'"/>';}
 for(let k=0;k<22;k++)fl+='<circle cx="'+(rn()*1600).toFixed(0)+'" cy="'+(740+rn()*150).toFixed(0)+'" r="6" fill="'+['#f472b6','#fde047','#fff'][k%3]+'"/>';
 let cl='';for(let k=0;k<34;k++)cl+='<rect x="'+(k*48)+'" y="596" width="24" height="108" fill="#fff"/>';
 let fn='';for(let k=0;k<34;k++)fn+='<rect x="'+(620+k*13)+'" y="420" width="8" height="110" fill="#9ca3af"/>';
 return '<svg class="bgk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="mks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3f5"/><stop offset="1" stop-color="#d9f1ff"/></linearGradient><linearGradient id="mkw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a35a"/><stop offset="1" stop-color="#b9793a"/></linearGradient><linearGradient id="mkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc04a"/><stop offset="1" stop-color="#3f9a34"/></linearGradient></defs>'
 +'<rect width="1600" height="900" fill="url(#mks)"/>'+tr+'<rect y="420" width="1600" height="130" fill="#7aa07a" opacity=".35"/>'+fn+'<path d="M600 470H1000M600 520H1000" stroke="#9ca3af" stroke-width="7"/>'+cr+'<rect y="690" width="1600" height="210" fill="url(#mkg)"/>'+fl+bn+'<path d="M0 64Q800 150 1600 64" stroke="#7c2d12" stroke-width="4" fill="none" opacity=".6"/>'
 +'<rect y="540" width="1600" height="44" fill="url(#mkw)"/><rect y="540" width="1600" height="8" fill="#f1c27d"/><rect y="584" width="1600" height="124" fill="#dc2626"/>'+cl+'<path d="M0 704Q40 740 80 704T160 704T240 704T320 704T400 704T480 704T560 704T640 704T720 704T800 704T880 704T960 704T1040 704T1120 704T1200 704T1280 704T1360 704T1440 704T1520 704T1600 704V690H0z" fill="#dc2626"/>'
 +'<g id="mkpl"></g></svg>';}
function bust(p,i){const g=p.ik==='s-pr',c=esc(p.w);
 return '<div class="bust m3b'+i+'" id="mb'+i+'"><svg viewBox="0 0 300 270"><path d="M48 270Q48 198 150 192Q252 198 252 270z" fill="'+c+'"/><path d="M48 270Q48 198 150 192Q252 198 252 270z" fill="url(#sh)"/><path d="M118 192L150 228L182 192" fill="#fff" stroke="#e5e7eb" stroke-width="3"/>'
 +'<path d="M236 222Q266 246 232 262" stroke="'+c+'" stroke-width="30" stroke-linecap="round" fill="none"/>'
 +hdp(g?'s-girl':'s-boy',30,-8,1)
 +'<clipPath id="mkfc"><ellipse cx="150" cy="108" rx="68" ry="62"/></clipPath><g clip-path="url(#mkfc)"><g class="mo"><ellipse cx="150" cy="160" rx="24" ry="16" fill="#7f1d1d" stroke="#5b1010" stroke-width="2"/><ellipse cx="150" cy="170" rx="13" ry="6.5" fill="#fb7185"/></g><g class="mcl"><ellipse cx="150" cy="160" rx="31" ry="20" fill="#e0ae82"/><ellipse class="mm" cx="150" cy="163" rx="11" ry="4.5" fill="#8f3a2a"/></g></g>'
 +'<g class="mcc"><circle cx="113" cy="158" r="11" fill="#f6bd98"/><circle cx="187" cy="158" r="11" fill="#f6bd98"/></g>'
 +'<g class="ba"><path d="M232 262L178 196" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/><ellipse cx="172" cy="190" rx="15" ry="10" transform="rotate(-48 172 190)" fill="#e5e7eb" stroke="#94a3b8" stroke-width="2"/><rect x="215" y="247" width="34" height="30" rx="13" fill="'+SK+'" stroke="#c98a5b" stroke-width="2"/><path d="M226 254v16M234 254v16M242 254v16" stroke="#c98a5b" stroke-width="2" stroke-linecap="round"/><ellipse cx="222" cy="248" rx="11" ry="6" transform="rotate(-25 222 248)" fill="'+SK+'" stroke="#c98a5b" stroke-width="2"/></g></svg></div>';}
const PX=[[215,305,395,485,575,665],[1335,1245,1155,1065,975,885]],SX=[28,1452];
const MXA=[520,1080],ORD=[0,1].map(i=>[0,1,2,3,4,5].sort((a,b)=>Math.abs(PX[i][a]-MXA[i])-Math.abs(PX[i][b]-MXA[i])));
const FOOD='<path d="M11 16c1-8 21-8 22 0-5 3-17 3-22 0z" fill="#d97706"/><ellipse cx="25" cy="11" rx="5" ry="3" fill="#fff"/><circle cx="25" cy="11" r="2" fill="#facc15"/><path d="M13 14c3-3 7-4 10-3" stroke="#fde68a" stroke-width="1.2" fill="none"/>';
function mkPlates(){const g=$('mkpl');if(!g||!S)return;let h='';
 S.ps.forEach((p,i)=>{const r=Math.max(p.goal-p.pos,0),f=Math.min(r,6);
  for(let k=0;k<6;k++){const e=S.eat&&S.eat.i===i&&S.eat.k===k,x=PX[i][k]-45+(e?(MXA[i]-PX[i][k])*(S.eat.sl||0):0),full=ORD[i].indexOf(k)>=6-f;
   if(e){h+='<use href="#s-plk" x="'+x+'" y="520" width="90" height="61"/>';if(S.eat.f>0)h+='<g transform="translate('+x+' 520) scale(2.045) translate(22 17) scale('+S.eat.f+') translate(-22 -17)">'+FOOD+'</g>';}
   else h+='<use href="#'+(full?'s-plt':'s-plk')+'" x="'+x+'" y="520" width="90" height="61"/>';}
  for(let k=0;k<Math.min(r,32);k++)h+='<use href="#s-plt" x="'+SX[i]+'" y="'+(590-82-k*7)+'" width="120" height="82"/>';
  h+='<text x="'+(SX[i]+60)+'" y="615" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" stroke="#7f1d1d" stroke-width="5" paint-order="stroke">×'+r+'</text>';});
 g.innerHTML=h;}
/* lengan + sendok yang bergerak (sisi kiri; pemain 2 dicerminkan) */
const MK_S=[621,477],MK_REST=[566,462,-50];
function mkIK(a,b,H){const dx=H[0]-MK_S[0],dy=H[1]-MK_S[1],l=Math.hypot(dx,dy)||1,d=Math.max(Math.min(l,a+b-2),Math.abs(a-b)+2),ux=dx/l,uy=dy/l,aa=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-aa*aa)),bx=MK_S[0]+ux*aa,by=MK_S[1]+uy*aa,c1=[bx+uy*h,by-ux*h],c2=[bx-uy*h,by+ux*h];return c1[1]>c2[1]?c1:c2;}
function mkArm(i,B,al,fd){const e=$('mkarm');if(!e||!S)return;const L=78,r=al*Math.PI/180,H=[B[0]+L*Math.cos(r),B[1]-L*Math.sin(r)],E=mkIK(66,100,H),c=esc(S.ps[i].w);
 const sp='<g transform="translate('+H[0].toFixed(1)+' '+H[1].toFixed(1)+') scale(-1 1) rotate('+al.toFixed(1)+')"><path d="M0 0H62" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/><ellipse cx="78" cy="0" rx="18" ry="10" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>'+(fd?'<path d="M63 -3C65 -17 91 -17 93 -3z" fill="#d97706"/><ellipse cx="80" cy="-12" rx="6" ry="3.5" fill="#fff"/><circle cx="80" cy="-12" r="2.2" fill="#facc15"/>':'')+'<rect x="-17" y="-15" width="34" height="30" rx="13" fill="'+SK+'" stroke="#c98a5b" stroke-width="2"/><path d="M-4 -8v16M4 -8v16M12 -8v16" stroke="#c98a5b" stroke-width="2" stroke-linecap="round"/><ellipse cx="-4" cy="-15" rx="13" ry="6.5" transform="rotate(8 -4 -15)" fill="'+SK+'" stroke="#c98a5b" stroke-width="2"/></g>';
 e.innerHTML='<g'+(i?' transform="matrix(-1 0 0 1 1600 0)"':'')+'><path d="M'+MK_S[0]+' '+MK_S[1]+'L'+E[0].toFixed(1)+' '+E[1].toFixed(1)+'" stroke="'+c+'" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M'+E[0].toFixed(1)+' '+E[1].toFixed(1)+'L'+H[0].toFixed(1)+' '+H[1].toFixed(1)+'" stroke="'+SK+'" stroke-width="24" stroke-linecap="round" fill="none"/>'+sp+'</g>';}
/* animasi makan: 2 suapan, sendok ke piring -> mulut terbuka -> mengunyah */
async function mkEat(i,s0,r0){
 const f=Math.min(r0,6),k=ORD[i][6-f],lx=i?1600-PX[1][k]:PX[0][k],b=$('mb'+i),ok=()=>S===s0&&!S.tutup;
 const ST=[528,548,14],MO=[530,410,-24],BK=[560,432,-42];
 const go=(A,B,ms,lift,fd)=>tw(ms,u=>mkArm(i,[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u-lift*Math.sin(Math.PI*u)],A[2]+(B[2]-A[2])*u,fd));
 let cur=MK_REST;S.eat={i:i,k:k,f:1,sl:0};b.classList.add('m3ea');mkPlates();
 try{await tw(240,u=>{S.eat.sl=u;mkPlates();});if(!ok())return false;
  for(let n=0;n<2;n++){
   await go(cur,ST,n?260:300,28,0);if(!ok())return false;
   S.eat.f=1-(n+1)/2;mkPlates();
   await go(ST,MO,360,40,1);if(!ok())return false;
   b.classList.add('m3op');mkArm(i,MO,MO[2],1);await jd(160);if(!ok())return false;
   b.classList.remove('m3op');b.classList.add('m3ch');mkArm(i,MO,MO[2],0);
   if(n===0)popAt('mkpop','Nyam! 😋','#fff',i?72:28,11);
   const bk=go(MO,BK,260,0,0);await jd(380);await bk;if(!ok())return false;
   b.classList.remove('m3ch');cur=BK;}
  await go(cur,MK_REST,260,8,0);if(!ok())return false;
  await tw(220,u=>{S.eat.sl=1-u;mkPlates();});
  return ok();
 }finally{const a=$('mkarm');if(S===s0){if(a)a.innerHTML='';S.eat=null;}b.classList.remove('m3ea','m3op','m3ch');}
}
function mkHud(){S.ps.forEach((p,i)=>{const r=Math.max(p.goal-p.pos,0);$('mp'+i).textContent=p.ben*10;$('ms'+i).textContent='Sisa '+r+' piring';$('mc'+i).classList.toggle('on',i===S.t);$('mb'+i).classList.toggle('on',i===S.t);});mkPlates();}
function mkTik(){if(!S||S.tutup)return;const s=Math.max(0,Math.round((S.wk-Date.now())/1000)),e=$('x3wkt');if(e)e.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(s<=0)mkAkhir(0);}
function mkAkhir(w){if(S.tutup)return;S.tutup=true;
 const u=S.ps.map((p,i)=>i).sort((a,b)=>{const A=S.ps[a],B=S.ps[b];return (A.goal-A.pos)-(B.goal-B.pos)||B.ben-A.ben;});
 u.forEach((k,n)=>{S.ps[k].rank=n+1;S.ps[k].sel=true;});S.sel=S.ps.length;
 const m=$('mkpop');if(m)popAt('mkpop','🏆 '+S.ps[u[0]].nama+' menang!','#fde047',50,30);
 setTimeout(akhir,2300);}
function mk(){
 if(!S.rc){S.rc=1;S.wk=Date.now()+300000;const s0=S,iv=setInterval(()=>{if(S!==s0||s0.tutup){clearInterval(iv);return;}mkTik();},1000);
  const j=$('jalur');j.className='arena';
  const card=(p,i)=>'<div class="mkc p'+i+'" id="mc'+i+'"><div class="h">Pemain '+(i+1)+'</div><div class="pt">'+por(p.ik)+'</div><div class="m3nm">'+nm9(p.nama,16)+'</div><div class="f">Poin : <b id="mp'+i+'">0</b><small id="ms'+i+'"></small></div></div>';
  j.innerHTML=kls(bgM()+card(S.ps[0],0)+card(S.ps[1],1)
  +'<div class="ttw" style="top:.8cqw"><div class="t1">Lomba Makan</div><div class="t2">Tercepat</div><div class="sub">Jawab Soal, Makan Piringnya!</div></div>'
  +'<div class="mkt"><em>⏰</em><div><b id="x3wkt">05:00</b><small>Waktu Tersisa</small></div></div>'
  +bust(S.ps[0],0)+bust(S.ps[1],1)
  +'<svg class="ov" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" id="mkov"><g id="mkarm"></g></svg>'
  +'<div class="m3rul"><h4>Aturan Permainan :</h4><ol><li><i>1</i>Ada 10 piring di setiap pemain.</li><li><i>2</i>Jika jawabannya benar, makan 1 piring.</li><li><i>3</i>Jika jawabannya salah, tumpukan piring bertambah 1.</li><li><i>4</i>Pemenang: piring habis duluan!</li></ol></div>'
  +'<div class="mq c4" style="left:23cqw;width:54cqw;bottom:1.6cqw"><div class="mqh">Soal Matematika</div><div class="rq qq"></div><div class="qo"></div><div class="gil" id="mkg"></div></div>'
  +'<div class="rib"><span class="trf">🏆</span>Siapa yang Habis Duluan, Dialah Pemenangnya!</div><div class="m3pop" id="mkpop"></div>');
  bindOv();mkTik();}
 const p=S.ps[S.t],i=S.t,s0=S;mkHud();$('mkg').textContent='';
 ask(ABCD(buatSoal()),async ok=>{const b=$('mb'+i);$('mkg').textContent='';S.ov.querySelector('.qo').innerHTML='';
  if(ok){const r0=Math.max(p.goal-p.pos,0);p.ben++;p.pos++;S.ov.querySelector('.qq').textContent='Benar! Waktunya makan… 😋';
   const fin=await mkEat(i,s0,r0);if(!fin||S!==s0||S.tutup)return;
   S.ov.querySelector('.qq').textContent='Hap! 1 piring habis! 😋';popAt('mkpop','+10 poin','#fde047',i?72:28,9);mkHud();await jd(700);}
  else{p.goal++;b.classList.remove('m3no');void b.offsetWidth;b.classList.add('m3no');S.ov.querySelector('.qq').textContent='Salah! Tumpukan piring bertambah 1 😅';popAt('mkpop','Piring +1','#fca5a5',i?72:28,9);mkHud();await jd(1100);}
  if(S!==s0||S.tutup)return;
  if(p.pos>=p.goal){mkAkhir(1);return;}
  S.t=1-S.t;mulaiGiliran();});}
G.piring.khusus=mk;

/* ================= 16. PANAH UNTUK MENANG ================= */
function bgP(){const rn=rn0(33);let tw1='',fl='',bn='',tr='',pk='';
 const tower=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#d9d2c0"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#sh)"/><path d="M'+(x-10)+' '+y+'L'+(x+w/2)+' '+(y-w*1.15)+'L'+(x+w+10)+' '+y+'z" fill="'+c+'"/><rect x="'+(x+w/2-9)+'" y="'+(y+28)+'" width="18" height="38" rx="9" fill="#475569"/><path d="M'+(x+w/2)+' '+(y-w*1.15)+'V'+(y-w*1.15-46)+'" stroke="#64748b" stroke-width="3"/><path d="M'+(x+w/2)+' '+(y-w*1.15-46)+'l36 9-36 9z" fill="#ef4444"/>';
 tw1+=tower(130,250,110,250,'#2563eb')+tower(420,300,100,200,'#3b82f6')+tower(1080,300,100,200,'#3b82f6')+tower(1330,200,150,300,'#2563eb')+'<rect x="230" y="380" width="190" height="130" fill="#cfc8b4"/><rect x="520" y="400" width="560" height="110" fill="#cfc8b4"/><rect x="1180" y="380" width="150" height="130" fill="#cfc8b4"/>';
 let bl='';for(let k=0;k<36;k++)bl+='<rect x="'+(k*45)+'" y="392" width="24" height="16" fill="#cfc8b4"/>';
 for(let k=0;k<30;k++){const x=k*56,y=60+Math.sin(Math.PI*k/29)*40;bn+='<path d="M'+x+' '+y.toFixed(0)+'L'+(x+36)+' '+(y+6).toFixed(0)+'L'+(x+18)+' '+(y+46).toFixed(0)+'z" fill="'+['#ef4444','#facc15','#3b82f6','#22c55e','#f472b6'][k%5]+'" opacity=".9"/>';}
 for(let k=0;k<3;k++)tr+='<circle cx="'+(60+k*70)+'" cy="'+(290+k*10)+'" r="110" fill="'+(k%2?'#43b05a':'#2f9e44')+'"/><circle cx="'+(1540-k*70)+'" cy="'+(300+k*8)+'" r="110" fill="'+(k%2?'#43b05a':'#2f9e44')+'"/>';
 for(let k=0;k<38;k++)pk+='<path d="M'+(k*42+4)+' 640V548L'+(k*42+16)+' 534L'+(k*42+28)+' 548V640z" fill="#d9a35f" stroke="#8b5a2b" stroke-width="2"/>';
 for(let k=0;k<22;k++)fl+='<circle cx="'+(rn()*1600).toFixed(0)+'" cy="'+(680+rn()*200).toFixed(0)+'" r="6" fill="'+['#f472b6','#fde047','#fff'][k%3]+'"/>';
 return '<svg class="bgk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="pks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8f0"/><stop offset="1" stop-color="#cfeeff"/></linearGradient><linearGradient id="pkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc04a"/><stop offset="1" stop-color="#3f9a34"/></linearGradient></defs><rect width="1600" height="900" fill="url(#pks)"/><g fill="#fff" opacity=".9"><ellipse cx="300" cy="150" rx="110" ry="28"/><ellipse cx="1180" cy="130" rx="130" ry="30"/></g>'
 +tr+tw1+bl+'<rect y="500" width="1600" height="400" fill="url(#pkg)"/><ellipse cx="800" cy="760" rx="780" ry="110" fill="#c69a5b"/><ellipse cx="800" cy="760" rx="700" ry="80" fill="#d8b274" opacity=".7"/>'+pk+'<path d="M0 604H1600" stroke="#8b5a2b" stroke-width="10"/>'+fl+bn+'</svg>';}
function pnHud(){S.ps.forEach((p,i)=>{const f=$('hf'+i);f.style.width=p.hp+'%';f.className=p.hp<=25?'crit':p.hp<=50?'low':'';$('ht'+i).textContent='HP : '+Math.round(p.hp);$('x3pb'+i).classList.toggle('on',i===S.t&&!S.pnEnd);});}
function pn(){
 if(!S.rc){S.rc=1;S.pnEnd=0;S.ps.forEach(p=>p.hp=100);const j=$('jalur');j.className='arena';
  const box=(p,i)=>'<div class="pnb p'+i+'" id="x3pb'+i+'"><div class="pic">'+por(p.ik)+'</div><div class="in"><span class="lab">Pemain '+(i+1)+'</span><div class="hp"><i id="hf'+i+'"></i><b id="ht'+i+'">HP : 100</b></div><small>'+nm9(p.nama,16)+'</small></div></div>';
  const arc=(p,i)=>'<div class="arc m3a'+i+'" id="ar'+i+'"><svg viewBox="0 0 340 340" style="color:'+esc(p.w)+'"><use href="#'+(p.ik==='s-pr'?'s-archP':'s-archL')+'" width="340" height="340"/></svg></div>';
  j.innerHTML=kls(bgP()+box(S.ps[0],0)+box(S.ps[1],1)
  +'<div class="ttw" style="top:.4cqw"><div class="t1" style="font-size:4cqw">🎯 Panah</div><div class="t2 bl" style="font-size:4.6cqw">Untuk Menang</div><div class="sub" style="font-size:1.55cqw">Serang Lawan, Jawab Soalnya, Raih Kemenangan!</div></div>'
  +arc(S.ps[0],0)+arc(S.ps[1],1)
  +'<div class="mq" style="left:35cqw;width:30cqw;top:21cqw"><div class="mqh" id="pnh">Soal Matematika</div><div class="rq qq"></div><div class="qo"></div></div>'
  +'<svg class="ov" id="pnov" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><g id="aw0"><g transform="translate(210 362)"><use href="#s-arw" width="200" height="24" style="color:#38bdf8"/></g></g><g id="aw1"><g transform="translate(1390 362) scale(-1 1)"><use href="#s-arw" width="200" height="24" style="color:#f472b6"/></g></g><g id="pfx"></g></svg>'
  +'<div class="m3rul"><h4>Aturan Permainan :</h4><ol><li><i>1</i>Jawab soal matematika dulu.</li><li><i>2</i>Jawaban benar: panah kuat (30).</li><li><i>3</i>Jawaban salah: panah lemah (10).</li><li><i>4</i>Yang bertahan, dialah pemenangnya!</li></ol></div>'
  +'<div class="wn" id="pwn"><span class="cr">👑</span><b>PEMENANG</b><span class="pw2" id="pwt"></span></div>'
  +'<div class="rib"><span class="trf">🎯</span>Game Selesai!<br>Yang Bertahan adalah Pemenang!</div><div class="m3pop" id="ppop"></div>');
  bindOv();}
 const i=S.t,o=1-i,p=S.ps[i],q=S.ps[o],s0=S,dir=i?-1:1,mq=S.ov.querySelector('.mq'),qq=S.ov.querySelector('.qq'),qo=S.ov.querySelector('.qo');pnHud();
 const setA=(k,dx,dy,rt)=>$('aw'+k).setAttribute('transform','translate('+dx.toFixed(1)+' '+dy.toFixed(1)+') rotate('+(rt||0).toFixed(1)+' '+(k?1290:310)+' 374)');
 const ln=(ms,f)=>new Promise(r=>{const t0=performance.now();(function k(t){const u=Math.min(1,(t-t0)/ms);f(u);u<1?requestAnimationFrame(k):r();})(t0);});
 const mati=()=>S!==s0||S.tutup;
 mq.classList.remove('hide');$('pnh').textContent=nm9(p.nama,10)+' · jawab dulu 🏹';
 ask(ABCD(buatSoal()),async ok=>{
  const dm=ok?30:10;qo.innerHTML='';qq.textContent=ok?'Benar! Panahmu melesat kuat 💥':'Salah! Panahmu melesat lemah…';if(ok)p.ben++;
  await jd(500);if(mati())return;
  mq.classList.add('hide');await jd(260);if(mati())return;
  const arc=$('ar'+i),x0=-dir*22;
  arc.classList.add('shoot');await tw(560,u=>setA(i,x0*u,0,0));if(mati())return;
  arc.classList.remove('shoot');
  const dx=dir*(i?955:965),h=ok?70:125,dy=ok?0:36,dur=ok?620:960,hx=i?250:1350;
  await ln(dur,u=>{const x=x0+(dx-x0)*u,y=-h*Math.sin(Math.PI*u)+dy*u,vx=dx-x0,vy=-h*Math.PI*Math.cos(Math.PI*u)+dy;setA(i,x,y,Math.atan2(vy,vx)*180/Math.PI-(i?180:0));});
  if(mati())return;
  $('aw'+i).setAttribute('opacity','0');
  const fx=$('pfx');fx.innerHTML='<path id="pbs" d="'+star(hx,400,ok?90:46,ok?46:24,9)+'" fill="'+(ok?'#fde047':'#fdba74')+'" stroke="#f97316" stroke-width="8" stroke-linejoin="round" opacity=".95"/>';
  tw(420,u=>{const e=$('pbs');if(e){e.setAttribute('transform','translate('+hx+' 400) scale('+(.4+1.1*u)+') translate('+(-hx)+' -400)');e.setAttribute('opacity',1-u*.8);}}).then(()=>{fx.innerHTML='';});
  $('ar'+o).classList.add(ok?'hurt':'hurt2');popAt('ppop','-'+dm,ok?'#fde047':'#fdba74',o?75:25,14);
  const h0=q.hp,h1=Math.max(0,h0-dm);
  await tw(600,u=>{q.hp=h0+(h1-h0)*u;pnHud();});q.hp=h1;pnHud();
  await jd(500);if(mati())return;$('ar'+o).classList.remove('hurt','hurt2');
  $('aw'+i).setAttribute('opacity','1');setA(i,0,0,0);
  if(q.hp<=0){S.pnEnd=1;p.rank=1;q.rank=2;p.sel=true;q.sel=true;S.sel=2;pnHud();
   $('pwt').textContent='Pemain '+(i+1)+' · '+p.nama.slice(0,14);$('pwn').classList.add('on');$('ar'+i).classList.add('win');
   await jd(2600);if(S!==s0)return;S.tutup=true;akhir();return;}
  S.t=o;mulaiGiliran();});}
G.panah.khusus=pn;

/* ================= 17. PETUALANGAN MATEMATIKA ================= */
G.petualangan.goal=100;
G.petualangan.a='Pilih pemain dan warna baju. Start di pojok kiri bawah, jalan menyusuri sampai kastil (petak 100). Tiap giliran dadu dikocok lalu muncul soal matematika: benar = maju sesuai angka dadu, salah = tetap di tempat. Yang sampai kastil lebih dulu juara 1, disusul yang lain sampai tersisa satu pemain.';
const LN=[[330,1490],[1490,330],[330,1490],[1490,330],[330,1340]],LY=[655,557,459,361,263];
function tpos(n){if(n<=0)return[0,0];const l=Math.min(4,Math.floor((n-1)/20)),k=(n-1)-l*20,a=LN[l][0],b=LN[l][1];return[a+(b-a)*k/19,LY[l]];}
const PT=[];for(let n=0;n<=100;n++)PT[n]=tpos(n);
const PSTART=i=>[215+(i%2)*40,670+(i>1?20:0)];
const poff=i=>[(i%2?11:-11),(i>1?8:0)];
function bgT(){const rn=rn0(7);let h='',road='M'+PT[1][0]+' '+PT[1][1];
 for(let l=0;l<5;l++){const e=l===4?100:(l+1)*20,s=l*20+1;road+='L'+PT[e][0]+' '+PT[e][1];if(l<4){const d=l%2?-1:1,x=PT[e][0];road+='C'+(x+d*95)+' '+PT[e][1]+' '+(x+d*95)+' '+PT[e+1][1]+' '+x+' '+PT[e+1][1];}}
 let tl='';for(let n=1;n<=100;n++){const[x,y]=PT[n],g=n===100,m=n%10===0;tl+='<rect x="'+(x-25)+'" y="'+(y-21)+'" width="50" height="42" rx="9" fill="'+(g?'#fde047':m?'#ffe3a0':'#fff4d2')+'" stroke="'+(g?'#b45309':'#cdb26a')+'" stroke-width="2.5"/><text x="'+x+'" y="'+(y+8)+'" text-anchor="middle" font-size="'+(n>=100?20:23)+'" font-weight="800" fill="#1e2a78">'+n+'</text>';}
 let st='';[606,508,410,312].forEach((y,k)=>{st+='<path d="M390 '+y+'Q800 '+(y-18)+' 1430 '+y+'" fill="none" stroke="#2f8fd0" stroke-width="34" stroke-linecap="round"/><path d="M390 '+y+'Q800 '+(y-18)+' 1430 '+y+'" fill="none" stroke="#6ac9f5" stroke-width="26" stroke-linecap="round"/><path d="M330 '+(y-4)+'Q800 '+(y-22)+' 1480 '+(y-4)+'" fill="none" stroke="#bdeaff" stroke-width="3" stroke-dasharray="26 40" opacity=".8"/>';
  [560+k*130,1060-k*90].forEach(bx=>{st+='<g transform="translate('+bx+' '+(y-8)+')"><rect x="-34" y="-20" width="68" height="44" rx="6" fill="#b9793a" stroke="#5b3a1e" stroke-width="3"/><path d="M-22 -20V24M-8 -20V24M6 -20V24M20 -20V24" stroke="#5b3a1e" stroke-width="2.5"/></g>';});});
 let tr='';[[70,520],[140,820],[250,860],[60,860],[1560,560],[1570,700],[1540,820],[1450,800],[200,380],[1580,430]].forEach(a=>{tr+='<ellipse cx="'+a[0]+'" cy="'+(a[1]+50)+'" rx="40" ry="9" fill="#0003"/><rect x="'+(a[0]-7)+'" y="'+(a[1]-10)+'" width="14" height="60" fill="#7a4a1f"/><circle cx="'+a[0]+'" cy="'+(a[1]-34)+'" r="44" fill="#2f9e44"/><circle cx="'+(a[0]-18)+'" cy="'+(a[1]-16)+'" r="28" fill="#43b05a"/><circle cx="'+(a[0]+20)+'" cy="'+(a[1]-18)+'" r="26" fill="#38a24c"/>';});
 let fl='';for(let k=0;k<40;k++){const x=rn()*1600,y=240+rn()*600;if(y>650&&x>250&&x<1560)continue;fl+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="5" fill="'+['#f472b6','#fde047','#fff','#c084fc'][k%4]+'"/>';}
 const cas='<g transform="translate(1340 0)"><rect x="-120" y="130" width="240" height="120" fill="#e6dfcf"/><rect x="-120" y="130" width="240" height="120" fill="url(#sh)"/>'
  +[[-120,60,'#2563eb'],[-40,20,'#3b82f6'],[40,60,'#2563eb'],[100,90,'#3b82f6']].map(a=>'<rect x="'+(a[0]-26)+'" y="'+(a[1]+40)+'" width="52" height="'+(210-a[1])+'" fill="#e6dfcf" stroke="#cbd5e1" stroke-width="2"/><path d="M'+(a[0]-34)+' '+(a[1]+40)+'L'+a[0]+' '+(a[1]-34)+'L'+(a[0]+34)+' '+(a[1]+40)+'z" fill="'+a[2]+'"/><path d="M'+a[0]+' '+(a[1]-34)+'V'+(a[1]-70)+'l28 8-28 8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>').join('')
  +'<path d="M-30 250V200a30 30 0 0160 0V250z" fill="#5b3a1e"/><rect x="-96" y="160" width="22" height="30" rx="11" fill="#475569"/><rect x="74" y="160" width="22" height="30" rx="11" fill="#475569"/></g>';
 const rib='<g transform="translate(1170 205) rotate(-4)"><path d="M0 0H190L205 28L190 56H0L-15 28z" fill="#dc2626" stroke="#fde047" stroke-width="4"/><text x="95" y="24" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">FINISH</text><text x="95" y="48" text-anchor="middle" font-size="26" font-weight="800" fill="#fde047">100</text></g>';
 const wf='<path d="M40 230L120 200L260 240L290 420L230 470L90 460L30 380z" fill="#8f99a3" stroke="#6b7280" stroke-width="4"/><path d="M110 215L190 235L175 430L120 430z" fill="#7dd3fc" opacity=".95"/><path d="M130 220L140 428M155 225L160 428" stroke="#fff" stroke-width="6" opacity=".7"/><ellipse cx="150" cy="486" rx="140" ry="34" fill="#3da5e0"/><ellipse cx="150" cy="486" rx="110" ry="22" fill="#7dd3fc"/>';
 const mill='<g transform="translate(400 120)"><path d="M-30 110L-18 20H18L30 110z" fill="#e8dcc0" stroke="#b9a77a" stroke-width="3"/><path d="M-24 20L0 -8L24 20z" fill="#a0522d"/><g transform="translate(0 4)" stroke="#8b5a2b" stroke-width="5"><path d="M0 0L-52 -40M0 0L40 -52M0 0L52 40M0 0L-40 52"/></g><circle cy="4" r="6" fill="#5b3a1e"/></g>';
 const chest='<g transform="translate(255 612)"><rect x="-34" y="-10" width="68" height="40" rx="8" fill="#a0612b" stroke="#5b3a1e" stroke-width="4"/><path d="M-34 -10Q0 -42 34 -10z" fill="#c98b4b" stroke="#5b3a1e" stroke-width="4"/><rect x="-6" y="-6" width="12" height="16" fill="#fde047" stroke="#b45309" stroke-width="2"/><circle cx="-18" cy="-14" r="5" fill="#fde047"/><circle cx="12" cy="-18" r="4" fill="#facc15"/></g>';
 const sg='<g transform="translate(55 548) rotate(-4)"><rect x="40" y="40" width="14" height="90" fill="#7a4a1f"/><path d="M0 20H120L146 46L120 72H0z" fill="#c98b4b" stroke="#5b3a1e" stroke-width="5"/><text x="64" y="58" text-anchor="middle" font-size="25" font-weight="800" fill="#fff" stroke="#5b3a1e" stroke-width="4" paint-order="stroke">START</text></g>';
 return '<svg class="bgk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8f0"/><stop offset="1" stop-color="#d4f0ff"/></linearGradient><linearGradient id="tgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7acb52"/><stop offset="1" stop-color="#3e9b35"/></linearGradient></defs><rect width="1600" height="900" fill="url(#tsk)"/><g fill="#fff" opacity=".9"><ellipse cx="640" cy="120" rx="70" ry="20"/><ellipse cx="1100" cy="90" rx="80" ry="22"/></g><path d="M0 230L150 110L300 210L470 90L650 210L840 120L1010 210L1180 100L1360 200L1600 120V300H0z" fill="#9db8d8"/><path d="M0 250Q400 200 800 235T1600 215V900H0z" fill="url(#tgr)"/>'
  +'<ellipse cx="260" cy="470" rx="150" ry="70" fill="#43ab3a" opacity=".5"/>'+fl+st+wf+mill+cas+'<path d="'+road+'" fill="none" stroke="#b79a58" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/><path d="'+road+'" fill="none" stroke="#ecdcae" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>'+tl+tr+rib+chest+sg+'</svg>';}
const dieSvg=n=>{const P={1:[[50,50]],2:[[28,28],[72,72]],3:[[28,28],[50,50],[72,72]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]}[n];return '<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="4"/>'+P.map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="9" fill="#1f2937"/>').join('')+'</svg>';};
function ptPawn(p,i){const st=PSTART(i),g=p.ik==='s-pr',c=esc(p.w),pn=g?SK:'#1e3a8a';
 const leg=k=>'<g id="x3l'+k+i+'" transform="translate('+(k?-2:2)+' -26)"><rect x="-4.6" y="-3" width="9.2" height="17" rx="4.6" fill="'+pn+'"/><g id="x3k'+k+i+'" transform="translate(0 12)"><rect x="-4.2" y="0" width="8.4" height="13" rx="4.2" fill="'+pn+'"/><ellipse cx="3" cy="13" rx="8" ry="3.8" fill="#fff" stroke="#475569" stroke-width="1.4"/></g></g>';
 const arm=k=>'<g id="x3a'+k+i+'" transform="translate('+(k?-11:11)+' -45)"><rect x="-4.4" y="-3" width="8.8" height="14" rx="4.4" fill="'+c+'"/><rect x="-3.6" y="9" width="7.2" height="12" rx="3.6" fill="'+SK+'"/><circle cy="22" r="4.2" fill="'+SK+'"/></g>';
 const bd=g?'M-9 -26V-46Q0 -50 9 -46V-26L15 -13H-15z':'M-11 -24Q-13 -38 -9 -47Q0 -51 9 -47Q13 -38 11 -24z';
 return '<g id="x3pw'+i+'" transform="translate('+st[0]+' '+st[1]+')"><ellipse rx="22" ry="8" fill="'+c+'" stroke="#fff" stroke-width="3"/><ellipse rx="14" ry="4" fill="#0004"/><g id="x3bd'+i+'"><g id="x3ff'+i+'"><g transform="scale(.82)">'+leg(1)+arm(1)+'<path d="'+bd+'" fill="'+c+'"/><path d="'+bd+'" fill="url(#sh)"/>'+leg(0)+hd(g?'s-girl':'s-boy',-14,-77,.117)+arm(0)+'</g></g></g></g>';}
/* pose berjalan: ayunan kaki + lutut menekuk, ayunan tangan berlawanan, badan naik-turun tiap langkah */
function ptPose(i,x,y,ph,fc,mv){const w=$('x3pw'+i);if(!w)return;const T=(id,t)=>{const e=$(id+i);if(e)e.setAttribute('transform',t);};
 w.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');
 T('x3bd','translate(0 '+(mv?-3.2*Math.abs(Math.sin(ph)):0).toFixed(1)+')');T('x3ff','scale('+fc+' 1)');
 [0,1].forEach(k=>{const f=ph+k*Math.PI,s=Math.sin(f),a=mv?32:0;
  T('x3l'+k,'translate('+(k?-2:2)+' -26) rotate('+(-a*s).toFixed(1)+')');
  T('x3k'+k,'translate(0 12) rotate('+(mv?36*Math.max(0,Math.cos(f)):0).toFixed(1)+')');
  T('x3a'+k,'translate('+(k?-11:11)+' -45) rotate('+(mv?a*.85*s:(k?-4:4)).toFixed(1)+')');});}
/* jalur satu langkah (petak a-1 -> a): lurus, atau melengkung di ujung baris mengikuti jalan */
function ptSegs(i,a,b){const o=poff(i),P=n=>n<=0?PSTART(i):[PT[n][0]+o[0],PT[n][1]+16+o[1]],out=[];
 for(let n=a+1;n<=b;n++){const A=P(n-1),B=P(n);let f;
  if(n>1&&(n-1)%20===0){const d=((((n-1)/20)-1)%2)?-1:1;f=u=>{const m=1-u;return[m*m*m*A[0]+3*m*m*u*(A[0]+d*95)+3*m*u*u*(B[0]+d*95)+u*u*u*B[0],m*m*m*A[1]+3*m*m*u*A[1]+3*m*u*u*B[1]+u*u*u*B[1]];};}
  else f=u=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
  let len=0,pr=f(0);for(let k=1;k<=16;k++){const c=f(k/16);len+=Math.hypot(c[0]-pr[0],c[1]-pr[1]);pr=c;}
  out.push({f:f,len:len});}
 return out;}
async function ptWalk(i,a,b,s0){const p=S.ps[i],segs=ptSegs(i,a,b),V=.2,tot=segs.reduce((q,s)=>q+s.len,0);if(!tot)return;
 let fc=p.fc||1,last=null;
 await new Promise(res=>{const t0=performance.now();(function k(t){if(S!==s0||S.tutup){res();return;}
  const d=Math.min(tot,(t-t0)*V);let acc=0,jx=segs.length-1,u=1;
  for(let j=0;j<segs.length;j++){if(d<=acc+segs[j].len){jx=j;u=(d-acc)/segs[j].len;break;}acc+=segs[j].len;}
  const xy=segs[jx].f(u);if(last){const dx=xy[0]-last[0];if(Math.abs(dx)>.12)fc=dx>0?1:-1;}last=xy;
  if(p.pos<a+jx){p.pos=a+jx;ptHud();}
  ptPose(i,xy[0],xy[1],d/61*Math.PI,fc,1);
  d<tot?requestAnimationFrame(k):res();})(t0);});
 if(S!==s0||S.tutup)return;
 p.fc=fc;p.pos=b;ptHud();const e=segs[segs.length-1].f(1);ptPose(i,e[0],e[1],0,fc,0);}
function ptHud(){S.ps.forEach((p,i)=>{const c=$('x3pc'+i);c.classList.toggle('on',i===S.t&&!p.sel);c.classList.toggle('sl',!!p.sel);$('x3pn'+i).textContent=p.pos+'/100';});}
function pt(){
 if(!S.rc){S.rc=1;const j=$('jalur');j.className='arena';
  const chip=(p,i)=>'<div class="c" id="x3pc'+i+'" style="--cl:'+esc(p.w)+'"><i>'+por(p.ik)+'</i><span>'+nm9(p.nama,12)+'<small>petak</small></span><b id="x3pn'+i+'">0/100</b></div>';
  j.innerHTML=kls(bgT()
  +'<svg class="ov" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" id="ptov">'+S.ps.map(ptPawn).join('')+'</svg>'
  +'<div class="ptp">'+S.ps.map(chip).join('')+'</div>'
  +'<div class="ttw" style="top:.4cqw"><div class="t1" style="font-size:4.6cqw">Petualangan</div><div class="t2 bl" style="font-size:5.4cqw">Matematika</div><div class="sub" style="font-size:1.55cqw">Jelajahi Labirin, Raih Kemenangan!</div></div>'
  +'<div class="dcp" id="dcb" role="button" tabindex="0">Kocok Dadu<span class="dv" id="dcv">'+dieSvg(6)+'</span><small id="pth"></small></div>'
  +'<div class="m3rul cek sm"><h4>Aturan Permainan :</h4><ol><li><i>✓</i>Lempar dadu, lalu jawab soal.</li><li><i>✓</i>Benar: maju sesuai angka dadu.</li><li><i>✓</i>Salah: tetap di tempat.</li><li><i>✓</i>Capai finish 100, jadi juara!</li></ol></div>'
  +'<div class="mq c4" style="left:30.5cqw;width:39.5cqw;bottom:1cqw"><div class="mqh">Soal Matematika</div><div class="rq qq"></div><div class="qo"></div></div>'
  +'<div class="rib"><span class="trf">🏆</span>Ayo Taklukkan Labirin<br>dan Buktikan Kemampuanmu!</div><div class="m3pop" id="ptpop"></div>');
  bindOv();const dcb=$('dcb'),tap=()=>{if(S&&S.dcWait){const w=S.dcWait;S.dcWait=null;w();}};dcb.onclick=tap;dcb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap();}};}
 const p=S.ps[S.t],i=S.t,s0=S;ptHud();
 (async()=>{
  const dc=$('dcb'),dv=$('dcv'),qq=S.ov.querySelector('.qq'),mati=()=>S!==s0||S.tutup;
  qq.textContent=nm9(p.nama,14)+', klik dadunya untuk mengocok! 🎲';S.ov.querySelector('.qo').innerHTML='';$('pth').textContent='👆 Klik dadu';
  dc.classList.add('siap');
  await new Promise(res=>{S.dcWait=res;});if(mati())return;
  dc.classList.remove('siap');dc.classList.add('kocok');$('pth').textContent='Mengocok…';qq.textContent='Mengocok dadu… 🎲';
  for(let k=0;k<14;k++){dv.innerHTML=dieSvg(1+acak(6));await jd(70+k*9);if(mati())return;}
  dc.classList.remove('kocok');S.d=1+acak(6);dv.innerHTML=dieSvg(S.d);dc.classList.add('mendarat');setTimeout(()=>dc.classList.remove('mendarat'),600);
  $('pth').textContent='Benar = maju '+S.d+' petak';
  await jd(500);if(mati())return;
  ask(ABCD(buatSoal()),async ok=>{S.ov.querySelector('.qo').innerHTML='';
   if(ok){p.ben++;const a=p.pos,b=Math.min(p.goal,a+S.d);qq.textContent='Benar! Maju '+(b-a)+' petak 🎉';
    await ptWalk(i,a,b,s0);if(mati())return;}
   else{qq.textContent='Salah! Tetap di petak '+p.pos+' 😅';}
   await jd(700);if(mati())return;
   if(p.pos>=p.goal&&!p.sel){p.sel=true;p.rank=++S.sel;ptHud();popAt('ptpop','🏆 '+p.nama+' sampai kastil!','#fde047',50,20);await jd(1800);if(mati())return;}
   const sisa=S.ps.filter(x=>!x.sel);
   if(sisa.length<=1){if(sisa[0]){sisa[0].sel=true;sisa[0].rank=++S.sel;}S.tutup=true;akhir();return;}
   do{S.t=(S.t+1)%S.ps.length;}while(S.ps[S.t].sel);mulaiGiliran();});
 })();}
G.petualangan.khusus=pt;
})();
/* ===== AKHIR BLOK: JS_3GAME ===== */
