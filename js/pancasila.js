
/* ===== BLOK: JS_PANCASILA (Cepat Menjawab Soal Pancasila) ===== */
(function(){
const SK='#f2b98d',OUT='#1f2a44',PQW=300000;
const nm9=(s,n)=>esc(String(s).slice(0,n||12));
const X=(i,x)=>i?1600-x:x;
const lerp=(a,b,u)=>a+(b-a)*u;
const rn=seed=>{let z=seed;return()=>(z=z*16807%2147483647)/2147483647;};
const ln=(ms,f)=>new Promise(r=>{const t0=performance.now();(function k(t){const u=Math.min(1,(t-t0)/ms);f(u);u<1?requestAnimationFrame(k):r();})(t0);});
const hd=(id,x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')" clip-path="url(#'+(id==='s-boy'?'hdb':'hdc')+')"><use href="#'+id+'" width="240" height="340"/></g>';
const star=(cx,cy,R,r,n)=>{let d='';for(let k=0;k<n*2;k++){const a=Math.PI/n*k-Math.PI/2,m=k%2?r:R;d+=(k?'L':'M')+(cx+m*Math.cos(a)).toFixed(1)+' '+(cy+m*Math.sin(a)).toFixed(1);}return d+'z';};
const popAt=(id,txt,col,x,y)=>{const e=$(id);if(!e)return;e.textContent=txt;e.style.color=col||'#fde047';if(x!=null){e.style.left=x+'cqw';e.style.top=y+'cqw';}e.classList.remove('m3go');void e.offsetWidth;e.classList.add('m3go');};

const kls=k=>'<div class="kelas mdv pqg" id="kls">'+k+'</div>';
const bindOv=()=>{S.ov=$('kls');S.ovHide=0;S.ov.addEventListener('click',e=>{const b=e.target.closest('.qo [data-i]');if(b&&S.cb&&!S.kunci)jawab(+b.dataset.i);});$('soal').textContent='';$('opsi').innerHTML='';$('info').textContent='';};

/* ---------- Bank soal: Pancasila (sila, lambang, perilaku) dan norma ---------- */
const S1='Ketuhanan Yang Maha Esa',S2='Kemanusiaan yang Adil dan Beradab',S3='Persatuan Indonesia',S4='Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',S5='Keadilan Sosial bagi Seluruh Rakyat Indonesia';
const BPQ=[
'Sila pertama Pancasila adalah ...|'+S1+'|'+S2+'|'+S3+'|'+S4,
'Sila kedua Pancasila berbunyi ...|'+S2+'|'+S1+'|'+S3+'|'+S5,
'Sila ketiga Pancasila berbunyi ...|'+S3+'|'+S2+'|'+S1+'|'+S5,
'Sila keempat Pancasila berbunyi ...|'+S4+'|'+S3+'|'+S1+'|'+S2,
'Sila kelima Pancasila berbunyi ...|'+S5+'|'+S3+'|'+S1+'|'+S2,
'"Persatuan Indonesia" adalah sila ke ...|3|1|2|4',
'"Kemanusiaan yang Adil dan Beradab" adalah sila ke ...|2|1|3|5',
'"Keadilan Sosial bagi Seluruh Rakyat Indonesia" adalah sila ke ...|5|4|3|2',
'Jumlah sila dalam Pancasila adalah ...|5|3|4|7',
'Lambang sila pertama Pancasila adalah ...|bintang|rantai|pohon beringin|kepala banteng',
'Lambang sila kedua Pancasila adalah ...|rantai|bintang|padi dan kapas|pohon beringin',
'Lambang sila ketiga Pancasila adalah ...|pohon beringin|kepala banteng|rantai|bintang',
'Lambang sila keempat Pancasila adalah ...|kepala banteng|pohon beringin|padi dan kapas|bintang',
'Lambang sila kelima Pancasila adalah ...|padi dan kapas|rantai|kepala banteng|bintang',
'Semboyan pada pita yang dicengkeram Garuda Pancasila adalah ...|Bhinneka Tunggal Ika|Tut Wuri Handayani|Indonesia Raya|Merdeka atau Mati',
'Rajin beribadah sesuai agama yang dianut mencerminkan sila ...|pertama|kedua|ketiga|keempat',
'Berdoa sebelum dan sesudah belajar mencerminkan sila ...|pertama|kedua|ketiga|kelima',
'Saling menghormati teman yang berbeda agama mencerminkan sila ...|pertama|ketiga|keempat|kelima',
'Tidak membeda-bedakan teman berdasarkan suku dan warna kulit mencerminkan sila ...|kedua|pertama|keempat|kelima',
'Menolong teman yang sedang sakit mencerminkan sila ...|kedua|pertama|ketiga|keempat',
'Perilaku yang sesuai dengan sila kedua adalah ...|saling mencintai sesama manusia|mengejek teman yang berbeda suku|memaksakan kehendak|menyontek saat ulangan',
'Mengikuti upacara bendera dengan khidmat mencerminkan sila ...|ketiga|pertama|kedua|kelima',
'Memakai produk dalam negeri mencerminkan sila ...|ketiga|pertama|kedua|keempat',
'Mengutamakan kepentingan bersama daripada kepentingan pribadi mencerminkan sila ...|ketiga|pertama|kedua|keempat',
'Perilaku yang TIDAK mencerminkan sila ketiga adalah ...|memilih teman hanya dari satu suku|menjaga persatuan di sekolah|mencintai tanah air|bangga berbahasa Indonesia',
'Memilih ketua kelas dengan musyawarah mencerminkan sila ...|keempat|pertama|kedua|kelima',
'Menghargai pendapat teman saat diskusi kelompok mencerminkan sila ...|keempat|pertama|ketiga|kelima',
'Tidak memaksakan kehendak saat bermusyawarah mencerminkan sila ...|keempat|pertama|kedua|ketiga',
'Melaksanakan hasil musyawarah dengan penuh tanggung jawab mencerminkan sila ...|keempat|pertama|kedua|kelima',
'Bersikap adil kepada semua teman tanpa pilih kasih mencerminkan sila ...|kelima|pertama|ketiga|keempat',
'Menghargai hasil karya teman mencerminkan sila ...|kelima|pertama|ketiga|keempat',
'Mau bekerja keras dan tidak bergantung pada orang lain mencerminkan sila ...|kelima|pertama|kedua|keempat',
'Norma yang bersumber dari ajaran agama disebut norma ...|keagamaan|kesopanan|kesusilaan|hukum',
'Norma yang bersumber dari hati nurani dan membedakan baik dan buruk disebut norma ...|kesusilaan|keagamaan|kesopanan|hukum',
'Norma yang mengatur tata krama dalam pergaulan sehari-hari disebut norma ...|kesopanan|keagamaan|kesusilaan|hukum',
'Norma yang dibuat oleh negara, tertulis, dan bersanksi tegas disebut norma ...|hukum|kesopanan|kesusilaan|keagamaan',
'Sanksi bagi pelanggar norma hukum diberikan oleh ...|negara melalui aparat penegak hukum|teman sekelas|tetangga|kakak kelas',
'Pelanggar norma keagamaan akan merasa ...|berdosa|dipenjara|didenda negara|dikeluarkan dari negara',
'Pelanggar norma kesopanan biasanya akan ...|dicap tidak sopan oleh masyarakat|dipenjara|didenda pengadilan|dihukum mati',
'Beribadah tepat waktu termasuk norma ...|keagamaan|hukum|kesopanan|kesusilaan',
'Mengucapkan salam saat bertemu guru termasuk norma ...|kesopanan|hukum|keagamaan|kesusilaan',
'Berkata jujur kepada orang tua termasuk norma ...|kesusilaan|hukum|kesopanan|keagamaan',
'Berhenti saat lampu lalu lintas berwarna merah termasuk norma ...|hukum|kesopanan|kesusilaan|keagamaan',
'Memakai helm saat naik sepeda motor termasuk norma ...|hukum|kesopanan|keagamaan|kesusilaan',
'Membayar pajak tepat waktu termasuk norma ...|hukum|kesopanan|kesusilaan|keagamaan',
'Menolong orang yang kesulitan karena dorongan hati nurani termasuk norma ...|kesusilaan|hukum|kesopanan|keagamaan',
'Membungkuk dan mengucap permisi saat lewat di depan orang tua termasuk norma ...|kesopanan|hukum|keagamaan|kesusilaan',
'Sikap yang sesuai norma kesopanan adalah ...|berbicara dengan bahasa yang santun|memotong pembicaraan orang lain|membuang sampah sembarangan|datang terlambat tanpa alasan',
'Mencuri barang milik orang lain melanggar norma ...|hukum|kesopanan saja|keagamaan saja|tidak melanggar norma apa pun',
'Memilih ketua kelas secara demokratis mencerminkan sila ...|keempat|pertama|kedua|ketiga',
'Beribadah dengan tenang tanpa mengganggu pemeluk agama lain mencerminkan sila ...|pertama|keempat|ketiga|kelima',
'Menerima hasil musyawarah dengan lapang dada mencerminkan sila ...|keempat|kedua|pertama|kelima',
'Membagi tugas piket secara adil mencerminkan sila ...|kelima|pertama|ketiga|keempat',
'Menyayangi teman dan tidak melakukan perundungan mencerminkan sila ...|kedua|ketiga|keempat|pertama',
'Mengutamakan musyawarah daripada kekerasan untuk menyelesaikan masalah mencerminkan sila ...|keempat|kedua|pertama|kelima',
'Bangga memakai bahasa Indonesia dengan baik mencerminkan sila ...|ketiga|pertama|kedua|kelima',
'Burung yang menjadi lambang negara Indonesia adalah ...|Garuda|Merpati|Cendrawasih|Kakatua',
'Pita yang dicengkeram Garuda Pancasila bertuliskan ...|Bhinneka Tunggal Ika|Pancasila|Indonesia Raya|Merdeka',
'Perisai di dada Garuda Pancasila melambangkan ...|lima sila Pancasila|lima pulau besar|lima suku bangsa|lima agama',
'Pancasila sebagai dasar negara berarti Pancasila menjadi ...|landasan dalam kehidupan bernegara|lagu kebangsaan|bendera negara|hari libur nasional',
'Contoh kewajiban siswa di sekolah adalah ...|menaati tata tertib|bermain saat pelajaran|datang terlambat|mencontek saat ujian',
'Contoh hak anak adalah ...|mendapat pendidikan|membolos pelajaran|mengganggu teman|membuang sampah sembarangan',
'Contoh perilaku jujur adalah ...|mengembalikan uang kembalian yang berlebih|menyembunyikan barang temuan|mencontek teman|berbohong demi nilai',
'Perilaku yang menunjukkan toleransi adalah ...|mengucapkan selamat hari raya kepada teman berbeda agama|mengejek agama teman|melarang teman beribadah|menjauhi teman berbeda suku',
'Berbicara dengan nada tinggi kepada guru melanggar norma ...|kesopanan|hukum|keagamaan saja|tidak ada norma',
'Membuang sampah pada tempatnya merupakan wujud ...|tanggung jawab terhadap lingkungan|kemalasan|sikap acuh|pemborosan',
'Memiliki SIM saat mengendarai kendaraan bermotor termasuk norma ...|hukum|kesopanan|keagamaan|kesusilaan',
'Ciri khas norma hukum adalah ...|memiliki sanksi tegas yang dibuat negara|bersumber dari kitab suci|hanya berupa teguran lisan|berasal dari kebiasaan keluarga',
'Hasil musyawarah yang sudah disepakati harus ...|dilaksanakan bersama|diabaikan|diubah sendiri|dilupakan',
'Sikap menghargai jasa pahlawan ditunjukkan dengan ...|menjaga kemerdekaan dan rajin belajar|melupakan sejarah|merusak taman makam pahlawan|tidak mengikuti upacara',
'Gotong royong membersihkan lingkungan mencerminkan sikap ...|peduli dan kerja sama|mementingkan diri sendiri|saling bersaing|tidak peduli',
'Membantu tetangga yang tertimpa musibah mencerminkan sila ...|kedua|ketiga|keempat|pertama',
'Memakai seragam sesuai aturan sekolah termasuk menaati ...|tata tertib|permainan|kebiasaan buruk|pelanggaran',
'Menyontek saat ujian bertentangan dengan sikap ...|jujur|disiplin|rapi|hemat',
'Rukun dengan teman sekelas yang berbeda suku menunjukkan sikap ...|toleransi|diskriminasi|egois|sombong'
];
function soalPQ(){const r=S.pqq[S.pqn++].split('|'),o=kocok(r.slice(1));return{q:r[0],o:o,a:o.indexOf(r[1])};}

/* ---------- Gambar: simbol, gradien, latar, Garuda, kotak soal, bom ---------- */
const DEFS='<filter id="pqBlur"><feGaussianBlur stdDeviation="2.2"/></filter>'
+'<radialGradient id="pqBomb" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#6b7280"/><stop offset=".38" stop-color="#1f2937"/><stop offset="1" stop-color="#030712"/></radialGradient>'
+'<radialGradient id="pqFire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff9c4"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".62" stop-color="#ff7a18"/><stop offset=".88" stop-color="#d9261c" stop-opacity=".85"/><stop offset="1" stop-color="#7f1d1d" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="pqSmoke" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6b7280"/><stop offset=".7" stop-color="#374151" stop-opacity=".85"/><stop offset="1" stop-color="#1f2937" stop-opacity="0"/></radialGradient>'
+'<linearGradient id="pqGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".4" stop-color="#f5c542"/><stop offset=".75" stop-color="#c8870f"/><stop offset="1" stop-color="#8a5508"/></linearGradient>'
+'<linearGradient id="pqWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a45"/><stop offset=".5" stop-color="#9a5f27"/><stop offset="1" stop-color="#6d3d14"/></linearGradient>'
+'<linearGradient id="pqMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b5563"/><stop offset=".4" stop-color="#d1d5db"/><stop offset="1" stop-color="#374151"/></linearGradient>'
+'<linearGradient id="pqSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ee"/><stop offset=".6" stop-color="#a8dcfa"/><stop offset="1" stop-color="#dff3ff"/></linearGradient>'
+'<linearGradient id="pqGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8bd45a"/><stop offset="1" stop-color="#4c9f38"/></linearGradient>'
+'<linearGradient id="pqYard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d6b4"/><stop offset="1" stop-color="#d3a577"/></linearGradient>'
+'<radialGradient id="pqLeaf" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#6fcf5c"/><stop offset="1" stop-color="#2a8a3e"/></radialGradient>'
+'<symbol id="s-bom" viewBox="0 0 80 40"><circle cx="40" cy="25" r="13" fill="url(#pqBomb)" stroke="#000" stroke-width="1.5"/><ellipse cx="35" cy="20" rx="4.5" ry="2.8" fill="#fff" opacity=".55" transform="rotate(-30 35 20)"/><rect x="35" y="9.5" width="10" height="4" rx="1.5" fill="#9ca3af" stroke="#111" stroke-width="1"/><path d="M40 9.5Q42 4 49 3" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round"/><path d="'+star(50,3,5,2,5)+'" fill="#fde047" stroke="#f97316" stroke-width=".8"/></symbol>'
+'<symbol id="s-pqs" viewBox="0 0 120 112"><ellipse cx="60" cy="104" rx="52" ry="6" fill="#000" opacity=".28"/>'
+'<path d="M10 54H110V97Q110 102 105 102H15Q10 102 10 97Z" fill="url(#pqWood)" stroke="#4a2a0c" stroke-width="3"/>'
+'<path d="M10 54V40Q10 15 60 15Q110 15 110 40V54Z" fill="url(#pqWood)" stroke="#4a2a0c" stroke-width="3"/>'
+'<path d="M12 70H108M12 86H108" stroke="#4a2a0c" stroke-width="1.6" opacity=".5"/><path d="M22 32Q60 14 98 32M16 44Q60 26 104 44" fill="none" stroke="#4a2a0c" stroke-width="1.4" opacity=".45"/>'
+'<path d="M22 54V26Q23 20 29 18H37V102H22Z" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2"/><path d="M98 54V26Q97 20 91 18H83V102H98Z" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2"/>'
+'<rect x="8" y="50" width="104" height="9" rx="3" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2"/>'
+'<rect x="50" y="48" width="20" height="24" rx="4" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2"/><circle cx="60" cy="58" r="3.2" fill="#4a2a0c"/><rect x="58.6" y="58" width="2.8" height="8" fill="#4a2a0c"/>'
+'<circle cx="60" cy="13" r="12" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2.5"/><path d="'+star(60,13,8.5,3.6,5)+'" fill="#fff6bf" stroke="#c8870f" stroke-width="1"/></symbol>'
+'<symbol id="s-pqj" viewBox="0 0 60 66"><circle cx="30" cy="38" r="23" fill="#fff" stroke="#374151" stroke-width="4"/><circle cx="30" cy="38" r="18" fill="#e0f2fe" stroke="#9ca3af" stroke-width="1.5"/><rect x="24" y="6" width="12" height="9" rx="2" fill="#6b7280" stroke="#374151" stroke-width="2"/><rect x="27" y="2" width="6" height="6" fill="#9ca3af"/><path d="M47 14l5-5" stroke="#6b7280" stroke-width="4" stroke-linecap="round"/><path d="M30 38L30 24M30 38L40 44" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/><circle cx="30" cy="38" r="2.6" fill="#374151"/><path d="M30 21v3M30 52v3M13 38h3M44 38h3" stroke="#374151" stroke-width="2"/></symbol>';
document.querySelector('body>svg defs').insertAdjacentHTML('beforeend',DEFS);

function garuda(){
 const F=(len,w)=>'M0 0C'+w+' '+(-len*.2)+' '+w+' '+(-len*.8)+' 0 '+(-len)+'C'+(-w)+' '+(-len*.8)+' '+(-w)+' '+(-len*.2)+' 0 0z';
 let wing='',tail='';
 for(let row=0;row<2;row++)for(let k=0;k<17;k++){const phi=252-k*5.6,len=(row?58:90)+Math.sin(k/16*Math.PI)*(row?14:22);
  wing+='<path d="'+F(len,row?11:13)+'" transform="translate(96 112) rotate('+(phi+90)+')" fill="url(#pqGold)" stroke="#8a5508" stroke-width="1.6"/>';}
 for(let k=0;k<8;k++){const phi=58+k*9;tail+='<path d="'+F(64,11)+'" transform="translate(120 170) rotate('+(phi+90)+')" fill="url(#pqGold)" stroke="#8a5508" stroke-width="1.6"/>';}
 const sh='<g transform="translate(120 140)"><path d="M-34 -48H34V22Q34 52 0 62Q-34 52 -34 22Z" fill="#fff" stroke="#3a2a10" stroke-width="4"/>'
 +'<clipPath id="pqShc"><path d="M-30 -44H30V22Q30 48 0 57Q-30 48 -30 22Z"/></clipPath><g clip-path="url(#pqShc)">'
 +'<rect x="-30" y="-44" width="30" height="32" fill="#d91e18"/><rect x="0" y="-44" width="30" height="32" fill="#fff"/><rect x="-30" y="12" width="30" height="46" fill="#fff"/><rect x="0" y="12" width="30" height="46" fill="#d91e18"/>'
 +'<path d="M-22 -34Q-15 -42 -8 -34L-4 -28Q-6 -22 -15 -20Q-24 -22 -26 -28Z" fill="#111"/><path d="M-24 -33l-5-5M-6 -33l5-5" stroke="#111" stroke-width="3"/>'
 +'<path d="M15 -14V-26" stroke="#5b3a1a" stroke-width="5"/><circle cx="15" cy="-32" r="11" fill="#2a8a3e"/><circle cx="8" cy="-26" r="7" fill="#3da654"/><circle cx="22" cy="-26" r="7" fill="#3da654"/>'
 +'<path d="M-22 48V24M-15 48V20M-8 48V24" stroke="#d9a21c" stroke-width="3"/><circle cx="-18" cy="32" r="3" fill="#d9a21c"/><circle cx="-8" cy="30" r="5" fill="#f1f5f9" stroke="#9ca3af" stroke-width="1"/>'
 +'<g fill="none" stroke="#fff" stroke-width="3"><rect x="8" y="22" width="7" height="10" rx="3.5"/><rect x="14" y="30" width="7" height="10" rx="3.5"/><rect x="20" y="38" width="7" height="10" rx="3.5"/></g>'
 +'<rect x="-30" y="-12" width="60" height="24" fill="#111"/></g><circle cx="0" cy="0" r="12" fill="url(#pqGold)" stroke="#7a4a07" stroke-width="2"/><path d="'+star(0,0,9.5,4,5)+'" fill="#111"/>'
 +'<path d="M-34 -48H34V22Q34 52 0 62Q-34 52 -34 22Z" fill="none" stroke="#3a2a10" stroke-width="4"/></g>';
 return tail+'<path d="M96 100Q120 84 144 100Q150 150 120 178Q90 150 96 100Z" fill="url(#pqGold)" stroke="#8a5508" stroke-width="2"/>'
 +'<g>'+wing+'</g><g transform="translate(240 0) scale(-1 1)">'+wing+'</g>'
 +'<path d="M96 100Q120 84 144 100Q150 150 120 178Q90 150 96 100Z" fill="url(#pqGold)" stroke="#8a5508" stroke-width="2"/>'
 +'<path d="M104 86Q120 76 136 86L130 96Q120 90 110 96Z" fill="url(#pqGold)" stroke="#8a5508" stroke-width="1.6"/>'
 +'<ellipse cx="112" cy="66" rx="18" ry="20" fill="url(#pqGold)" stroke="#8a5508" stroke-width="2"/>'
 +'<path d="M104 50Q112 36 126 44Q118 46 120 54Z" fill="url(#pqGold)" stroke="#8a5508" stroke-width="1.6"/><path d="M110 46Q114 30 130 34Q122 38 124 46Z" fill="#f5c542" stroke="#8a5508" stroke-width="1.4"/>'
 +'<path d="M97 62Q78 60 78 76Q86 70 97 74Z" fill="#e0701a" stroke="#7a3a08" stroke-width="2"/><circle cx="105" cy="59" r="4.2" fill="#fff" stroke="#3a2a10" stroke-width="1.4"/><circle cx="104" cy="59" r="2" fill="#111"/>'
 +'<path d="M100 150L88 196M140 150L152 196" stroke="#d9a21c" stroke-width="7" stroke-linecap="round"/><path d="M80 196l8 8M88 198l4 9M96 196l1 9M148 198l-4 9M152 196l8 8M144 196l-8 9" stroke="#7a4a07" stroke-width="3.5" stroke-linecap="round"/>'
 +sh
 +'<path d="M70 208Q120 198 170 208V228Q120 220 70 228Z" fill="#fff" stroke="#3a2a10" stroke-width="2.5"/><text x="120" y="221" text-anchor="middle" font-size="9" font-weight="800" fill="#3a2a10" letter-spacing=".3">BHINNEKA TUNGGAL IKA</text>';
}

function bgPQ(){
 const R=rn(11);
 const bld=(x,y,w,h,roof)=>{let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#efdcb8"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#000" opacity=".07"/>';
  const cols=Math.floor(w/46),rows=Math.floor((h-20)/44);
  for(let a=0;a<rows;a++)for(let b=0;b<cols;b++)s+='<rect x="'+(x+14+b*46)+'" y="'+(y+16+a*44)+'" width="30" height="28" fill="#8ec5ea" stroke="#b9a98a" stroke-width="3"/><path d="M'+(x+29+b*46)+' '+(y+16+a*44)+'v28" stroke="#b9a98a" stroke-width="2"/>';
  return s+'<path d="M'+(x-16)+' '+y+'L'+(x+w*.1)+' '+(y-50)+'H'+(x+w*.9)+'L'+(x+w+16)+' '+y+'z" fill="'+roof+'"/><path d="M'+(x-16)+' '+y+'H'+(x+w+16)+'" stroke="#0003" stroke-width="7"/>';};
 const tree=(x,y,r)=>{let s='<rect x="'+(x-r*.12)+'" y="'+(y+r*.3)+'" width="'+(r*.24)+'" height="'+(r*1.6)+'" fill="#6b4423"/>';
  for(let k=0;k<7;k++){const a=k/7*6.28;s+='<circle cx="'+(x+Math.cos(a)*r*.55).toFixed(0)+'" cy="'+(y+Math.sin(a)*r*.42).toFixed(0)+'" r="'+(r*.6).toFixed(0)+'" fill="url(#pqLeaf)"/>';}
  return s+'<circle cx="'+x+'" cy="'+(y-r*.1)+'" r="'+(r*.62)+'" fill="url(#pqLeaf)"/>';};
 let clouds='';[[250,60,70],[1180,40,60],[760,95,50]].forEach(c=>{clouds+='<g opacity=".92" fill="#fff"><ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="'+c[2]*1.6+'" ry="'+c[2]*.5+'"/><circle cx="'+(c[0]-c[2]*.5)+'" cy="'+(c[1]-c[2]*.28)+'" r="'+c[2]*.5+'"/><circle cx="'+(c[0]+c[2]*.4)+'" cy="'+(c[1]-c[2]*.35)+'" r="'+c[2]*.6+'"/></g>';});
 let yard='';for(let x=-1400;x<=3000;x+=200)yard+='<path d="M800 640L'+x+' 900" stroke="#8a5a2a" stroke-width="3" opacity=".12"/>';
 [690,745,820].forEach(y=>yard+='<path d="M0 '+y+'H1600" stroke="#8a5a2a" stroke-width="3" opacity=".12"/>');
 const flag='<path d="M95 128C165 82 235 162 305 112C375 62 430 98 492 44V82C430 140 375 104 305 152C235 202 165 124 95 170Z" fill="#e11d2a"/><path d="M95 170C165 124 235 202 305 152C375 104 430 140 492 82V116C430 170 375 136 305 186C235 232 165 158 95 204Z" fill="#fff" stroke="#e5e7eb" stroke-width="2"/><path d="M95 128C165 82 235 162 305 112C375 62 430 98 492 44" fill="none" stroke="#7f1d1d" stroke-width="2" opacity=".35"/>';
 let nails='';[[522,38],[1078,38],[522,140],[1078,140]].forEach(n=>nails+='<circle cx="'+n[0]+'" cy="'+n[1]+'" r="8" fill="#d1d5db" stroke="#4b5563" stroke-width="2.5"/><circle cx="'+(n[0]-2)+'" cy="'+(n[1]-2)+'" r="2.5" fill="#fff"/>');
 return '<svg class="bgk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="url(#pqSky)"/>'
 +'<g opacity=".28" stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M0 120L270 190M0 190L190 235M30 70L330 150"/><path d="M1600 120L1330 190M1600 190L1410 235M1570 70L1270 150"/></g>'+clouds
 +'<g filter="url(#pqBlur)">'+bld(110,212,330,130,'#d9653b')+bld(1240,150,340,196,'#c8532d')+bld(1000,265,160,86,'#d9653b')+'</g>'
 +'<g filter="url(#pqBlur)">'+tree(60,330,125)+tree(185,290,96)+tree(1540,300,120)+tree(1420,350,90)+tree(610,350,60)+tree(1000,345,56)+'</g>'
 +'<rect y="540" width="1600" height="120" fill="url(#pqGrass)"/><rect y="610" width="1600" height="60" fill="#3f8c34" opacity=".35"/>'
 +'<rect y="640" width="1600" height="260" fill="url(#pqYard)"/>'+yard
 +'<g opacity=".9">'+flag+'</g><g transform="translate(1600 0) scale(-1 1)" opacity=".9">'+flag+'</g>'
 +'<path d="M505 12H1095Q1130 18 1130 54V138L1092 176H508L470 138V54Q470 18 505 12Z" fill="#8a5a2b" stroke="#4a2c10" stroke-width="7"/>'
 +'<path d="M512 22H1088Q1120 26 1120 56V134L1086 166H514L480 134V56Q480 26 512 22Z" fill="url(#pqWood)" stroke="#5b3615" stroke-width="3"/>'
 +'<path d="M490 62H1110M486 100H1114M492 138H1108" stroke="#4a2c10" stroke-width="2.6" opacity=".4"/><path d="M700 22V166M900 22V166" stroke="#4a2c10" stroke-width="2" opacity=".25"/>'+nails
 +'<svg x="282" y="2" width="206" height="214" viewBox="0 0 240 250" overflow="visible">'+garuda()+'</svg></svg>';
}

/* ---------- Karakter (menghadap kanan; pemain 2 dicerminkan) ---------- */
const SH=[150,605],UA=82,FA=78,REST=[160,-95];
function lb(d,w,col){return '<path d="'+d+'" fill="none" stroke="'+OUT+'" stroke-width="'+(w+7)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';}
function fig(p,i){
 const g=p.ik==='s-pr',c=esc(p.w),shoe=g?'#ec4899':'#2563eb';
 let legs=lb('M190 782L138 838L108 872',44,SK)+lb('M264 782L314 832L342 866',44,SK)
  +lb('M128 850L108 872',46,'#fff')+lb('M322 841L342 866',46,'#fff')
  +'<ellipse cx="94" cy="884" rx="54" ry="22" fill="'+shoe+'" stroke="'+OUT+'" stroke-width="4"/><path d="M42 890Q94 906 146 890" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>'
  +'<ellipse cx="356" cy="874" rx="54" ry="22" fill="'+shoe+'" stroke="'+OUT+'" stroke-width="4"/><path d="M304 880Q356 896 408 880" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>';
 const bot=g?'<path d="M148 722H306L352 822Q228 846 104 822Z" fill="'+c+'" stroke="'+OUT+'" stroke-width="4"/><path d="M180 730L150 826M228 734V838M276 730L306 826" stroke="#0003" stroke-width="3"/><path d="M148 722H306" stroke="#fff" stroke-width="6" opacity=".5"/>'
  :'<path d="M142 722H312L322 810Q282 824 240 802Q232 790 227 770Q222 790 214 802Q172 824 134 810Z" fill="#1e3a8a" stroke="'+OUT+'" stroke-width="4"/><path d="M152 738L142 806M302 738L314 806" stroke="#fff" stroke-width="7"/>';
 const torso='<path d="M135 602Q146 566 192 562H264Q310 566 321 602L332 744Q228 770 128 744Z" fill="'+c+'" stroke="'+OUT+'" stroke-width="4"/><path d="M135 602Q146 566 192 562H264Q310 566 321 602L332 744Q228 770 128 744Z" fill="url(#sh)"/><path d="M130 736Q228 762 332 736" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/>'
  +'<path d="M192 564Q228 598 264 564" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>'
  +'<path transform="translate(228 668) scale(.95)" d="M0 -26L12 -9L40 -24L30 7L9 5L16 32L0 21L-16 32L-9 5L-30 7L-40 -24L-12 -9Z" fill="#fff" opacity=".92"/>';
 const neck='<rect x="204" y="536" width="48" height="44" rx="16" fill="#e6a77a" stroke="'+OUT+'" stroke-width="4"/>';
 const inner=lb('M312 606L362 650',56,c)+lb('M362 650L402 606',40,SK)
  +'<rect x="380" y="610" width="18" height="44" rx="6" transform="rotate(46 389 632)" fill="#fff" stroke="'+OUT+'" stroke-width="3"/>'
  +'<g transform="translate(402 606) rotate(-40)"><path d="M14 -8H60" stroke="'+OUT+'" stroke-width="22" stroke-linecap="round"/><path d="M14 -8H60" stroke="'+SK+'" stroke-width="15" stroke-linecap="round"/><rect x="-10" y="-22" width="36" height="42" rx="15" fill="'+SK+'" stroke="'+OUT+'" stroke-width="4"/><path d="M8 4H22M8 12H20" stroke="#c98a5b" stroke-width="3" stroke-linecap="round"/><ellipse cx="2" cy="18" rx="15" ry="8" transform="rotate(30 2 18)" fill="'+SK+'" stroke="'+OUT+'" stroke-width="3.5"/></g>';
 const outer='<g id="pqu'+i+'" transform="rotate('+REST[0]+' '+SH[0]+' '+SH[1]+')">'+lb('M'+SH[0]+' '+SH[1]+'H'+(SH[0]+UA),56,c)
  +'<g id="pql'+i+'" transform="translate('+(SH[0]+UA)+' '+SH[1]+') rotate('+(REST[1]-REST[0])+')">'+lb('M0 0H'+FA,40,SK)
  +'<rect x="'+(FA-34)+'" y="-21" width="16" height="42" rx="6" fill="#fff" stroke="'+OUT+'" stroke-width="3"/><g transform="translate('+FA+' 0)"><rect x="-6" y="-23" width="46" height="46" rx="19" fill="'+SK+'" stroke="'+OUT+'" stroke-width="4"/><path d="M18 -11H34M18 0H36M18 11H34" stroke="#c98a5b" stroke-width="3" stroke-linecap="round"/><ellipse cx="6" cy="-23" rx="17" ry="9" transform="rotate(-18 6 -23)" fill="'+SK+'" stroke="'+OUT+'" stroke-width="3.5"/></g></g></g>';
 const soot='<g class="pqsoot"><ellipse cx="225" cy="462" rx="106" ry="92" fill="#1c1917" opacity=".55"/><ellipse cx="190" cy="452" rx="15" ry="19" fill="#fff"/><ellipse cx="262" cy="452" rx="15" ry="19" fill="#fff"/><circle cx="194" cy="456" r="7" fill="#111"/><circle cx="258" cy="456" r="7" fill="#111"/></g>';
 let dz='';for(let k=0;k<3;k++){const a=k*2.094;dz+='<path d="'+star(Math.cos(a)*78,Math.sin(a)*22,15,6,5)+'" fill="#fde047" stroke="#f97316" stroke-width="2.5"/>';}
 return '<g transform="'+(i?'matrix(-1 0 0 1 1600 0)':'')+'"><g id="pqp'+i+'" class="pqp"><g class="pqid"><ellipse cx="225" cy="884" rx="210" ry="20" fill="#000" opacity=".25"/>'
  +legs+bot+torso+neck+hd(g?'s-girl':'s-boy',103,348,1.05)+soot+'<g transform="translate(225 340)" class="pqdz"><g class="pqdzr">'+dz+'</g></g>'+inner+outer+'</g></g></g>';
}
const bombArt='<g class="pqbin"><circle r="50" fill="url(#pqBomb)" stroke="#000" stroke-width="3"/><ellipse cx="-17" cy="-20" rx="15" ry="9" transform="rotate(-35 -17 -20)" fill="#fff" opacity=".55"/><path d="M-24 -42Q0 -56 24 -42L18 -58H-18Z" fill="url(#pqMetal)" stroke="#111" stroke-width="3"/><rect x="-21" y="-68" width="42" height="12" rx="4" fill="url(#pqMetal)" stroke="#111" stroke-width="3"/><path d="M0 -68Q4 -86 26 -92" fill="none" stroke="#d9b77a" stroke-width="7" stroke-linecap="round"/><path d="M0 -68Q4 -86 26 -92" fill="none" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="5 5"/><g class="pqsp" transform="translate(28 -94)"><circle r="15" fill="#fb923c" opacity=".6"/><path d="'+star(0,0,17,6,6)+'" fill="#fde047" stroke="#f97316" stroke-width="2"/><circle r="4.5" fill="#fff"/></g></g>';

/* ---------- Gerak lengan, bom, ledakan ---------- */
const bombPos=(tu,tf)=>{const r=Math.PI/180,E=[SH[0]+UA*Math.cos(tu*r),SH[1]+UA*Math.sin(tu*r)],H=[E[0]+FA*Math.cos(tf*r),E[1]+FA*Math.sin(tf*r)];return{H:H,B:[H[0]+58*Math.cos(tf*r),H[1]+58*Math.sin(tf*r)]};};
function placeBomb(i,x,y,rot){const e=$('pqm'+i);if(e)e.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+rot.toFixed(1)+')');}
function setArm(i,tu,tf){const u=$('pqu'+i),l=$('pql'+i);if(!u||!l||!S)return;u.setAttribute('transform','rotate('+tu.toFixed(1)+' '+SH[0]+' '+SH[1]+')');l.setAttribute('transform','translate('+(SH[0]+UA)+' '+SH[1]+') rotate('+(tf-tu).toFixed(1)+')');
 if(S.held&&S.held[i]){const b=bombPos(tu,tf).B;placeBomb(i,X(i,b[0]),b[1],0);}}
const armTo=(i,A,B,ms,f)=>ln(ms,u=>{const e=f?f(u):u;setArm(i,lerp(A[0],B[0],e),lerp(A[1],B[1],e));});
function hideBomb(i){const e=$('pqm'+i);if(e)e.setAttribute('opacity','0');const b=e&&e.querySelector('.pqbin');if(b)b.classList.remove('warn');if(S&&S.held)S.held[i]=false;}
function showBomb(i){const e=$('pqm'+i),b=e.querySelector('.pqbin');S.held[i]=true;setArm(i,REST[0],REST[1]);e.setAttribute('opacity','1');b.classList.remove('pop','warn');void b.getBoundingClientRect();b.classList.add('pop');}
function addSk(k,d){const p=S.ps[k],a=p.sk,b=Math.max(0,a+d);p.sk=b;const e=$('pqv'+k);ln(550,u=>{if(e)e.textContent=Math.round(lerp(a,b,u));});}
function hurt(k){const f=$('pqp'+k);if(!f)return;f.classList.remove('hit');void f.getBoundingClientRect();f.classList.add('hit','dz');setTimeout(()=>f.classList.remove('dz'),2000);setTimeout(()=>f.classList.remove('hit'),800);
 popAt('pqpop'+k,'−10','#ff3b30',k?91:9,25);addSk(k,-10);}
function boom(x,y,sc){sc=sc||1;const fx=$('pqfxg'),fl=$('pqfl');
 const A=Math.random()*6.28;let h='<circle class="f0" cx="'+x+'" cy="'+y+'" r="10" fill="url(#pqFire)"/><circle class="f1" cx="'+x+'" cy="'+y+'" r="10" fill="#fff"/><circle class="f2" cx="'+x+'" cy="'+y+'" r="10" fill="none" stroke="#fff7d6" stroke-width="12"/>';
 const N=16,D=10,M=7;
 for(let k=0;k<N;k++)h+='<path class="s'+k+'" d="" stroke="'+(k%2?'#fde047':'#fb923c')+'" stroke-width="'+(6+(k%3)*3)+'" stroke-linecap="round" fill="none"/>';
 for(let k=0;k<D;k++)h+='<rect class="d'+k+'" width="10" height="10" rx="2" fill="'+(k%3?'#1f2937':'#f97316')+'"/>';
 for(let k=0;k<M;k++)h+='<circle class="m'+k+'" r="30" fill="url(#pqSmoke)" opacity="0"/>';
 fx.insertAdjacentHTML('beforeend','<g>'+h+'</g>');const g=fx.lastElementChild,q=s=>g.querySelector(s);
 const sp=[],db=[],sm=[];for(let k=0;k<N;k++)sp.push(A+k*6.28/N+(Math.random()-.5)*.25);
 for(let k=0;k<D;k++)db.push([(Math.random()-.5)*900*sc,-(250+Math.random()*450)*sc]);
 for(let k=0;k<M;k++)sm.push([(Math.random()-.5)*150*sc,Math.random()*.25]);
 fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');S.ov.classList.remove('pqsh');void S.ov.offsetWidth;S.ov.classList.add('pqsh');setTimeout(()=>S.ov&&S.ov.classList.remove('pqsh'),600);
 const done=ln(1300,u=>{
  const e=Math.min(1,u/.34),fo=q('.f0'),c1=q('.f1'),c2=q('.f2');
  fo.setAttribute('r',(20+190*sc*(1-Math.pow(1-e,3))).toFixed(1));fo.setAttribute('opacity',u<.4?1:Math.max(0,1-(u-.4)/.35));
  c1.setAttribute('r',(10+110*sc*e).toFixed(1));c1.setAttribute('opacity',Math.max(0,1-u*4));
  c2.setAttribute('r',(20+260*sc*(1-Math.pow(1-Math.min(1,u/.5),2))).toFixed(1));c2.setAttribute('opacity',Math.max(0,.9-u*1.8));
  sp.forEach((a,k)=>{const r0=40*sc+240*sc*e,r1=r0+(70+(k%3)*30)*sc*Math.max(0,1-u*1.6);q('.s'+k).setAttribute('d','M'+(x+Math.cos(a)*r0).toFixed(1)+' '+(y+Math.sin(a)*r0).toFixed(1)+'L'+(x+Math.cos(a)*r1).toFixed(1)+' '+(y+Math.sin(a)*r1).toFixed(1));q('.s'+k).setAttribute('opacity',Math.max(0,1-u*1.7));});
  db.forEach((v,k)=>{const t=u*1.25,e2=q('.d'+k);e2.setAttribute('x',(x+v[0]*t).toFixed(1));e2.setAttribute('y',(y+v[1]*t+1500*t*t).toFixed(1));e2.setAttribute('opacity',Math.max(0,1-u*1.1));e2.setAttribute('transform','rotate('+(u*720*(k%2?1:-1))+' '+(x+v[0]*t)+' '+(y+v[1]*t+1500*t*t)+')');});
  sm.forEach((v,k)=>{const t=Math.max(0,(u-v[1])/(1-v[1])),e2=q('.m'+k);e2.setAttribute('cx',(x+v[0]*(.4+t)).toFixed(1));e2.setAttribute('cy',(y-30-t*190*sc-k*8).toFixed(1));e2.setAttribute('r',(30*sc+t*80*sc).toFixed(1));e2.setAttribute('opacity',t<=0?0:(t<.25?t*3.2:Math.max(0,.8*(1-(t-.25)/.75))));});
 }).then(()=>g.remove());
 return jd(560);}
function flyChest(btn,i){const c=S.ov.getBoundingClientRect(),r=btn.getBoundingClientRect(),k=c.width/1600,B=bombPos(REST[0],REST[1]).B,
  tx=X(i,B[0])*k-(r.left-c.left)-r.width/2,ty=B[1]*k-(r.top-c.top)-r.height/2,f=document.createElement('div');
 f.className='pqfly';f.style.cssText='left:'+(r.left-c.left)+'px;top:'+(r.top-c.top)+'px;width:'+r.width+'px;height:'+r.height+'px';f.innerHTML=btn.innerHTML;S.ov.appendChild(f);
 const a=f.animate([{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},{transform:'translate('+tx*.4+'px,'+(ty*.4-c.width*.06)+'px) scale(1.55) rotate(-9deg)',opacity:1,offset:.42},{transform:'translate('+tx+'px,'+ty+'px) scale(.5) rotate(12deg)',opacity:.1}],{duration:760,easing:'ease-in-out'});
 return a.finished.then(()=>f.remove(),()=>f.remove());}
async function lempar(i,mati){const o=1-i,T=[X(o,235),600],ez=u=>u*u*(3-2*u),eo=u=>1-Math.pow(1-u,3);
 await armTo(i,REST,[215,-135],340,ez);if(mati())return;
 await jd(90);if(mati())return;
 let rel=false,fl=null;
 await ln(300,u=>{const tu=lerp(215,335,ez(u)),tf=lerp(-135,-10,u*u*u);setArm(i,tu,tf);
  if(!rel&&u>=.8){rel=true;const B=bombPos(tu,tf).B,x0=X(i,B[0]),y0=B[1];S.held[i]=false;
   fl=ln(780,v=>{placeBomb(i,lerp(x0,T[0],v),lerp(y0,T[1],v)-260*Math.sin(Math.PI*v),v*(i?-1:1)*640);});}});
 if(mati())return;
 armTo(i,[335,-10],[385,40],200,eo).then(()=>armTo(i,[25,40],REST,520,ez));
 await fl;if(mati())return;
 hideBomb(i);await boom(T[0],T[1]-20,1);hurt(o);}
async function meledak(i,mati){const e=$('pqm'+i),b=e.querySelector('.pqbin');b.classList.add('warn');
 await ln(850,u=>{const j=Math.sin(u*70)*(3+u*7);setArm(i,REST[0]+j*.8,REST[1]+j);});if(mati())return;
 const B=bombPos(REST[0],REST[1]).B;hideBomb(i);setArm(i,REST[0],REST[1]);await boom(X(i,B[0]),B[1],1.15);hurt(i);}

/* ---------- Susunan layar dan alur permainan ---------- */
function fmtOpts(){S.ov.querySelectorAll('.qo button').forEach((b,k)=>{const t=b.textContent;b.innerHTML='<i>'+'ABCD'[k]+'</i><span>'+esc(t)+'</span>';if(t.length>38)b.classList.add('lg');});}
function pqTik(s0){if(S!==s0||s0.tutup)return;const sisa=Math.max(0,s0.wk-Date.now()),m=Math.floor(sisa/60000),d=Math.floor(sisa/1000)%60,e=$('pqw');
 if(e)e.textContent=String(m).padStart(2,'0')+':'+String(d).padStart(2,'0');const t=$('pqtm');if(t)t.classList.toggle('low',sisa<30000);
 if(sisa<=0&&!s0.pqUp){s0.pqUp=true;if(s0.pqWait){const w=s0.pqWait;s0.pqWait=null;w(null);}}}
async function pqAkhir(s0){if(S!==s0||S.tutup)return;S.tutup=true;clearInterval(S.pqiv);
 S.ps.forEach(p=>{p.sel=true;p.rank=1+S.ps.filter(q=>q.sk>p.sk||(q.sk===p.sk&&q.ben>p.ben)).length;});
 const mq=S.ov.querySelector('.mq');mq.classList.add('hide');$('pqrow').classList.remove('pilih');
 const a=S.ps[0],b=S.ps[1],seri=a.sk===b.sk,w=a.sk>b.sk?0:1;
 $('pqwb').textContent=seri?'SERI!':'PEMENANG';$('pqwt').textContent=seri?'Skor sama: '+a.sk:'Pemain '+(w+1)+' · '+S.ps[w].nama.slice(0,14);
 $('pqwn').classList.add('on');
 if(!seri){$('pqp'+w).classList.add('win');$('pqp'+(1-w)).classList.add('sad');}
 await jd(3200);if(S!==s0)return;akhir();}

function pq(){
 if(!S.rc){S.rc=1;S.pqq=kocok(BPQ).slice(0,10);S.pqn=0;S.used=0;S.pqUp=false;S.held=[false,false];S.arm=[REST.slice(),REST.slice()];S.pqWait=null;
  S.ps.forEach(p=>{p.sk=100;p.ben=0;p.sel=false;});S.wk=Date.now()+PQW;
  let ch='';for(let n=1;n<=10;n++)ch+='<button class="pqb" data-n="'+n+'" aria-label="Kotak soal '+n+'"><svg viewBox="0 0 120 112"><use href="#s-pqs"/><text x="60" y="90" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" stroke="#14308f" stroke-width="7" paint-order="stroke" stroke-linejoin="round">'+n+'</text></svg></button>';
  const sc=k=>'<div class="pqsc p'+k+'" id="pqs'+k+'"><div class="h">Pemain '+(k+1)+'</div><div class="n">'+nm9(S.ps[k].nama,16)+'</div><div class="v">Skor:<b id="pqv'+k+'">100</b></div></div>';
  const bm=k=>'<g id="pqm'+k+'" opacity="0" transform="translate(-200 -200)"><g class="pqbob">'+bombArt+'</g></g>';
  const j=$('jalur');j.className='arena';
  j.innerHTML=kls(bgPQ()
   +'<svg class="pqfig" id="pqfig" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">'+fig(S.ps[0],0)+fig(S.ps[1],1)+'</svg>'
   +'<div class="pqt1">Cepat Menjawab Soal</div><div class="pqt2">Pancasila</div><div class="pqsub">Tunjukkan Pengetahuanmu, Raih Kemenangan!</div>'
   +'<div class="pqtm" id="pqtm"><svg viewBox="0 0 60 66"><use href="#s-pqj"/></svg><div><small>Waktu</small><b id="pqw">05:00</b></div></div>'
   +'<div class="pqrow" id="pqrow">'+ch+'</div>'
   +'<div class="mq pqq"><div class="mqh" id="pqh">Soal</div><div class="rq qq"></div><div class="qo"></div></div>'
   +'<div class="pqin"><svg viewBox="26 -3 30 42"><use href="#s-bom" width="80" height="40"/></svg><div><span class="g">Jawab dengan benar,</span> lempar bom ke <span class="c">lawan!</span><br>Jawab salah, <span class="r">bom meledak pada diri sendiri!</span></div></div>'
   +sc(0)+sc(1)
   +'<svg class="ov pqfx" id="pqov" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">'+bm(0)+bm(1)+'<g id="pqfxg"></g></svg>'
   +'<div class="m3pop" id="pqpop0"></div><div class="m3pop" id="pqpop1"></div><div class="pqflash" id="pqfl"></div>'
   +'<div class="wn" id="pqwn"><span class="cr">👑</span><b id="pqwb">PEMENANG</b><span class="pw2" id="pqwt"></span></div>');
  bindOv();
  $('pqrow').onclick=e=>{const b=e.target.closest('.pqb');if(!b||!S||!S.pqWait||b.classList.contains('amb'))return;const w=S.pqWait;S.pqWait=null;w(b);};
  const s1=S;clearInterval(S.pqiv);S.pqiv=setInterval(()=>pqTik(s1),500);
  [0,1].forEach(k=>setArm(k,REST[0],REST[1]));
 }
 const i=S.t,s0=S,p=S.ps[i],mati=()=>S!==s0||S.tutup,mq=S.ov.querySelector('.mq'),qq=mq.querySelector('.qq'),qo=mq.querySelector('.qo'),row=$('pqrow');
 [0,1].forEach(k=>$('pqs'+k).classList.toggle('on',k===i));
 (async()=>{
  if(S.pqUp){await pqAkhir(s0);return;}
  mq.classList.remove('hide');$('pqh').textContent='Soal';qo.innerHTML='';
  qq.innerHTML=nm9(p.nama,14)+', pilih satu kotak soal! 👆';
  row.classList.add('pilih');
  const btn=await new Promise(res=>{S.pqWait=res;});
  row.classList.remove('pilih');if(mati())return;
  if(!btn){await pqAkhir(s0);return;}
  btn.classList.add('amb');S.used++;
  await flyChest(btn,i);if(mati())return;
  showBomb(i);await jd(380);if(mati())return;
  $('pqh').textContent='Soal ke-'+S.used;
  ask(soalPQ(),async ok=>{
   qo.innerHTML='';qq.textContent=ok?'Benar! Lempar bom ke lawan! 💥':'Salah! Bom meledak di tanganmu! 😱';if(ok)p.ben++;
   await jd(650);if(mati())return;mq.classList.add('hide');await jd(250);if(mati())return;
   if(ok)await lempar(i,mati);else await meledak(i,mati);
   if(mati())return;await jd(900);if(mati())return;
   if(S.used>=10||S.pqUp){await pqAkhir(s0);return;}
   S.t=1-i;mulaiGiliran();});
  fmtOpts();
 })();
}
G.pancasila.khusus=pq;
})();
/* ===== AKHIR BLOK: JS_PANCASILA ===== */

