
/* ===== BLOK: JS_FOTO_SLIDER (slider foto kelas dan sampul di halaman pilih game) ===== */
(function(){
const SL=[['cover','50% 50%','Kelas 5','UPT SD Negeri Sidorejo 1 Tuban'],
 ['200% auto','0% 44%','Anak-anak yang ceria','Semangat belajar setiap hari'],
 ['200% auto','50% 44%','Belajar bersama guru tercinta','Kompak dan penuh tawa'],
 ['200% auto','100% 44%','Siap berpetualang!','Ayo pilih permainan seru']];
const isi=$('fkIsi'),cap=$('fkCap'),dt=$('fkD');let n=0,tm=null,tahan=false;
isi.innerHTML=SL.map((s,i)=>'<div class="fkl" style="background-size:'+s[0]+';background-position:'+s[1]+'"></div>').join('');
dt.innerHTML=SL.map((s,i)=>'<i data-i="'+i+'" role="button" aria-label="Foto '+(i+1)+'"></i>').join('');
function tampil(i){n=(i+SL.length)%SL.length;[...isi.children].forEach((e,k)=>{e.classList.remove('on');if(k===n){void e.offsetWidth;e.classList.add('on');}});
 [...dt.children].forEach((e,k)=>e.classList.toggle('on',k===n));cap.innerHTML=esc(SL[n][2])+'<small>'+esc(SL[n][3])+'</small>';}
function jalan(){clearInterval(tm);tm=setInterval(()=>{if(!tahan&&$('menu').classList.contains('on'))tampil(n+1);},5000);}
$('fkP').onclick=()=>{tampil(n-1);jalan();};$('fkN').onclick=()=>{tampil(n+1);jalan();};
dt.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){tampil(+b.dataset.i);jalan();}});
const fs=$('fotoKelas');fs.addEventListener('mouseenter',()=>tahan=true);fs.addEventListener('mouseleave',()=>tahan=false);
let x0=null;fs.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
fs.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40){tampil(d<0?n+1:n-1);jalan();}});
tampil(0);jalan();
/* sampul besar di halaman setup tiap permainan */
const _bsCv=bukaSetup;bukaSetup=function(k){_bsCv(k);const c=$('cvSetup');c.innerHTML=coverGame(k);c.classList.add('ada');};
})();
/* ===== AKHIR BLOK: JS_FOTO_SLIDER ===== */
