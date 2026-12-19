
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const acak=n=>Math.floor(Math.random()*n);
const kocok=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const bulat=x=>Math.round(x*10)/10;
function ke(id){document.querySelectorAll('.layar').forEach(e=>e.classList.toggle('on',e.id===id));window.scrollTo(0,0);}
const svg=(id,c)=>'<svg class="'+c+'" viewBox="0 0 80 40"><use href="#'+id+'"/></svg>';

const WARNA=[['Merah','#ef4444'],['Biru','#2563eb'],['Hijau','#16a34a'],['Kuning','#eab308']];
const KID=[['Laki-laki','s-lk'],['Perempuan','s-pr']];
const G={
 mobil:{j:'Game Mobil',th:'s-mobil',st:15,goal:75,u:' km',min:2,max:4,mode:'maju',soal:'mat',ik:[['Mobil Sport','s-mobil']],bg:'#475569',lb:'linear-gradient(#64748b,#334155)',a:'Jawab soal matematika. Benar: mobil maju 15 km. Salah: mundur 15 km. Finish di 75 km.'},
 jet:{j:'Game Pesawat Jet',th:'s-jet',st:20,goal:100,u:' km',min:2,max:4,mode:'maju',soal:'jet',ik:[['Jet Tempur','s-jet']],bg:'#38bdf8',lb:'linear-gradient(#38bdf8,#e0f2fe)',a:'Jawab soal Bahasa Indonesia. Benar: jet maju 20 km. Salah: mundur 20 km. Finish di 100 km.'},
 lari:{j:'Lari Untuk Menang',th:'s-lk',st:10,goal:70,u:' km',min:2,max:4,mode:'maju',soal:'mat',ik:KID,bg:'#dc2626',lb:'linear-gradient(#c2410c,#b91c1c)',a:'Jawab soal matematika. Benar: pelari maju 10 km. Salah: mundur 10 km. Finish di 70 km.'},
 pohon:{j:'Menanam Pohon',th:'s-pohon',st:.5,goal:5,u:' m',min:2,max:4,mode:'maju',soal:'pohon',ik:KID,bg:'#65a30d',lb:'linear-gradient(#7dd3fc,#bbf7d0 60%,#65a30d 61%)',a:'Jawab soal Pancasila. Benar: bibit tumbuh 0,5 m. Salah: turun 0,5 m. Pohon 5 m juara!'},
 kerupuk:{j:'Lomba Makan Kerupuk',th:'s-krp',st:1,goal:8,u:'',min:4,max:4,mode:'kerupuk',soal:'mat',ik:KID,bg:'#b45309',lb:'linear-gradient(#fde68a,#b45309)',a:'4 pemain. Benar: kerupuk termakan 1/8 bagian. Salah: kerupuk tidak berkurang. Yang habis duluan juara.'},
 piring:{j:'Lomba Makan Tercepat',th:'s-plt',st:1,goal:10,u:'',min:2,max:2,mode:'piring',soal:'mat',ik:KID,bg:'#e11d48',lb:'linear-gradient(#fecdd3,#be123c)',a:'2 pemain, 10 piring masing-masing. Benar: 1 piring dimakan. Salah: tumpukan piring bertambah 1.'},
 petualangan:{j:'Petualangan Matematika',th:'s-cas',st:0,goal:30,u:'',min:2,max:4,mode:'dadu',soal:'mat',ik:KID,bg:'#16a34a',lb:'linear-gradient(#bbf7d0,#15803d)',a:'Kocok dadu, lalu jawab soal. Benar: maju sebanyak angka dadu. Salah: tetap di tempat. Capai kastil (petak 30)!'},
 capit:{j:'Mesin Capit Matematika',th:'s-capit',min:2,max:4,mode:'capit',soal:'mat',ik:KID,lb:'linear-gradient(#a5b4fc,#4338ca)',a:'Bergantian menjawab soal matematika. Benar: hadiah capit keluar (+1 hadiah). Salah: ganti pemain. Tiap pemain 10 giliran; hadiah terbanyak juara 1.'},
 basket:{j:'Basket Ball',th:'s-bola',min:2,max:2,mode:'basket',soal:'en',ik:KID,lb:'linear-gradient(#fdba74,#c2410c)',a:'1 lawan 1, waktu 5 menit. Soal Bahasa Inggris dulu: benar = lemparan masuk ring (+2 poin), salah = bola meleset. Poin tertinggi menang.'},
 ikan:{j:'Secret in the River',th:'s-ikan',min:2,max:2,mode:'ikan',soal:'en',ik:KID,lb:'linear-gradient(#67e8f9,#0e7490)',a:'1 lawan 1, waktu 5 menit. Dapat ikan, lalu jawab soal Bahasa Inggris: benar = ikan didapat, salah = ikan lepas. Common 5, Rare 10, Epic 20, Legend 50 poin.'},
 panah:{j:'Panah Untuk Menang',th:'s-panah',min:2,max:2,mode:'panah',soal:'mat',ik:KID,lb:'linear-gradient(#bbf7d0,#4d7c0f)',a:'Dimainkan berdua, nyawa masing-masing 100. Panah mengenai lawan, lalu jawab soal matematika: benar = damage besar (30), salah = damage kecil (10). Yang bertahan menang.'}
};
Object.assign(G,{pancasila:{j:'Cepat Menjawab Soal Pancasila',th:'s-bom',min:2,max:2,mode:'pancasila',soal:'pan',ik:KID,lb:'linear-gradient(#93c5fd,#1d4ed8)',a:'2 pemain, 10 kotak soal. Pilih kotak, lalu jawab soal Pancasila dan norma. Benar: bom dilempar ke lawan (lawan skor -10). Salah: bom meledak di tanganmu (skor sendiri -10). Skor awal 100; skor tertinggi setelah semua kotak habis menang.'},sheeva:{j:'Permainan Luar Angkasa',th:'s-roket',min:2,max:4,mode:'k',ik:KID,lb:'linear-gradient(#1e1b4b,#6d28d9)',a:'Mirip ular tangga, 100 petak. Lempar dadu lalu jawab soal matematika: benar = bonus +1 langkah. Roket hijau menaikkan jika benar, roket merah menurunkan jika salah. Bintang = giliran lagi. Petak kosong bisa diklaim; yang berhenti di petak lawan kehilangan 5 poin.'},sambung:{j:'Permainan Sambung Kata',th:'s-kata',min:2,max:4,mode:'k',area:['Hewan','Buah','Sekolah'],ik:KID,lb:'linear-gradient(#fde68a,#f59e0b)',a:'Pilih 1 dari 3 area, tiap area 20 soal. Pilih potongan kata yang menyambung huruf awal menjadi kata yang benar (+10 poin). Poin tertinggi menang.'},tebak:{j:'Permainan Tebak Kata',th:'s-tanya',min:2,max:4,mode:'k',area:['Hewan','Buah dan Sayur','Benda'],ik:KID,lb:'linear-gradient(#a7f3d0,#0d9488)',a:'Pilih 1 dari 3 area, tiap area 20 kotak. Buka kotak sampai muncul gambar, lalu pilih jawaban yang benar (+10 poin). Poin tertinggi menang.'},catur:{j:'Permainan Catur IPAS',th:'s-catur',min:2,max:2,mode:'k',ik:KID,lb:'linear-gradient(#a16207,#422006)',a:'Catur seperti biasa. Saat akan memakan bidak lawan, jawab soal IPAS: benar = bidak lawan dimakan, salah = bidak sendiri yang dimakan. Menang jika raja lawan jatuh.'},pvz:{j:'Learn Or Die',th:'s-zombi',min:1,max:1,mode:'k',ik:KID,lb:'linear-gradient(#84cc16,#14532d)',a:'Ambil matahari (jawab soal matematika), beli tanaman, dan tahan zombi sampai bos zombi ilmuwan kalah. Zombi masuk rumah = kalah.'}});
const D=[['AJI','pancasila'],['SHEEVA','sheeva'],['NUR','sambung'],['ELLEN','tebak'],['FERDI','mobil'],['NADA','kerupuk'],['GISSEL','capit'],['KHOIRUL','catur'],['FAIZ','jet'],['FIROH','pohon'],['KIKY','lari'],['HILMI','pvz'],['RAFIF','basket'],['BAGUS','ikan'],['IKE','piring'],['YUAN','panah'],['YAQDHAN','petualangan']];
const BJ=['Sinonim kata "cantik" adalah...|indah|jelek|besar|lambat','Antonim kata "rajin" adalah...|malas|giat|tekun|ulet','Sinonim kata "pintar" adalah...|pandai|bodoh|malas|lemah','Antonim kata "tinggi" adalah...|rendah|jangkung|panjang|besar','Persamaan kata "rumah" adalah...|kediaman|pasar|sekolah|taman','Idiom "panjang tangan" berarti...|suka mencuri|tangannya panjang|rajin bekerja|suka menolong','Idiom "banting tulang" berarti...|bekerja keras|patah tulang|berolahraga|beristirahat','Idiom "kepala batu" berarti...|keras kepala|kepala sakit|pintar|penurut','Idiom "buah bibir" berarti...|bahan pembicaraan|buah manis|bibir merah|makanan ringan','Antonim kata "gembira" adalah...|sedih|senang|riang|bahagia','Sinonim kata "cepat" adalah...|lekas|lambat|pelan|santai','Idiom "mata duitan" berarti...|gila harta|mata berkilau|suka melihat uang|mata sakit'];
const BP=['Sila pertama Pancasila berbunyi...|Ketuhanan Yang Maha Esa|Kemanusiaan yang adil dan beradab|Persatuan Indonesia|Keadilan sosial bagi seluruh rakyat Indonesia','Lambang sila kedua Pancasila adalah...|rantai|bintang|pohon beringin|kepala banteng','Lambang sila ketiga Pancasila adalah...|pohon beringin|bintang|kepala banteng|rantai','Lambang sila keempat Pancasila adalah...|kepala banteng|padi dan kapas|rantai|bintang','Sila kelima Pancasila berbunyi...|Keadilan sosial bagi seluruh rakyat Indonesia|Persatuan Indonesia|Ketuhanan Yang Maha Esa|Kemanusiaan yang adil dan beradab','Menghormati orang tua termasuk norma...|kesopanan|hukum|keagamaan|kesusilaan','Beribadah sesuai agama termasuk norma...|keagamaan|hukum|kesopanan|kesusilaan','Berkata jujur termasuk norma...|kesusilaan|hukum|kesopanan|keagamaan','Larangan mencuri yang ada sanksinya termasuk norma...|hukum|kesopanan|kesusilaan|keagamaan','Mengucapkan terima kasih termasuk norma...|kesopanan|hukum|keagamaan|kesusilaan','Saling menghormati antarumat beragama mengamalkan sila...|pertama|kedua|keempat|kelima','Musyawarah untuk mufakat sesuai sila...|keempat|pertama|ketiga|kelima'];

function pilih(h,t){const s=new Set([h]);while(s.size<4){const d=(1+acak(10))*(acak(2)?1:-1);if(h+d>=0)s.add(h+d);}const o=kocok([...s]);return{q:t,o:o.map(String),a:o.indexOf(h)};}
/* ===== BLOK: SOAL_VARIASI (generator soal matematika dan pengambil soal tanpa pengulangan) ===== */
const SOALV=(function(){
const NM_SOAL=['Ani','Budi','Citra','Dimas','Eka','Fajar','Gita','Hadi','Indah','Joko','Kiki','Lina','Made','Nia','Omar','Putri','Rafi','Sari','Tono','Umi','Vina','Wawan','Yuni','Zaki'];
const BR_SOAL=['kelereng','permen','kue','buku','apel','pensil','stiker','telur','jeruk','balon','kartu','bunga'];
const gcd=(a,b)=>b?gcd(b,a%b):a, kpk=(a,b)=>a/gcd(a,b)*b;
const rf=(a,b)=>a+acak(b-a+1), pk=a=>a[acak(a.length)];
const nf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const rp=n=>'Rp'+nf(n);
const fd=n=>Math.floor(n/10)+','+(n%10);
const pad2=n=>String(n).padStart(2,'0');
const jam=m=>pad2(Math.floor(m/60)%24)+'.'+pad2(m%60);

/* Soal angka: h = jawaban benar, cand = kemungkinan pilihan salah yang "menjebak" (kesalahan umum siswa) */
function opt(h,t,cand,f){f=f||nf;const s=new Set([h]);
 kocok((cand||[]).filter(x=>Number.isInteger(x)&&x>=0&&x!==h)).forEach(x=>{if(s.size<4)s.add(x);});
 const st=Math.max(3,Math.round(h*.1));let g=0;
 while(s.size<4&&g++<80){const x=h+(acak(2)?1:-1)*rf(1,st);if(x>=0)s.add(x);}
 const o=kocok([...s]);return{q:t,o:o.map(f),a:o.indexOf(h)};}
/* Soal teks: h = jawaban benar, w = daftar pilihan salah */
function optS(h,w,t){const s=[h];kocok(w).forEach(x=>{if(s.length<4&&s.indexOf(x)<0)s.push(x);});
 const o=kocok(s);return{q:t,o:o,a:o.indexOf(h)};}
function pilih(h,t){return opt(h,t,[h+1,h-1,h+10,h-10]);}

function hilang(){const j=acak(4);let a,b,c;
 if(j===0){a=rf(11,90);b=rf(11,90);c=a+b;return opt(a,'... + '+b+' = '+c,[a+10,a-10,a+1,a-1,c+b]);}
 if(j===1){a=rf(40,150);b=rf(11,a-5);c=a-b;return opt(b,a+' − ... = '+c,[b+10,b-10,b+1,b-1,a+c]);}
 if(j===2){a=rf(3,12);b=rf(3,12);c=a*b;return opt(a,'... × '+b+' = '+c,[a+1,a-1,a+2,a-2,c-b]);}
 c=rf(3,12);b=rf(3,12);a=b*c;return opt(b,a+' ÷ ... = '+c,[b+1,b-1,b+2,b-2,c]);}

function campur(){const j=acak(4);let a,b,c,h;
 if(j===0){a=rf(2,30);b=rf(2,9);c=rf(2,9);h=a+b*c;return opt(h,a+' + '+b+' × '+c+' = ?',[(a+b)*c,h+b,h-c,h+1,h-1]);}
 if(j===1){a=rf(2,12);b=rf(2,12);c=rf(2,9);h=(a+b)*c;return opt(h,'('+a+' + '+b+') × '+c+' = ?',[a+b*c,h+c,h-c,h+a,h-b]);}
 if(j===2){a=rf(3,12);b=rf(3,9);c=rf(2,a*b-1);h=a*b-c;return opt(h,a+' × '+b+' − '+c+' = ?',[a*b+c,h+2,h-2,h+10,h-10]);}
 a=rf(20,60);c=rf(2,6);b=c*rf(2,8);h=a-b/c;return opt(h,a+' − '+b+' ÷ '+c+' = ?',[a-b,h+c,h-1,h+1,a-c]);}

function pola(){const j=acak(4);let s,d,a,h,r;
 const t=a=>'Pola bilangan: '+a.join(', ')+', ... Bilangan berikutnya adalah ...';
 if(j===0){s=rf(1,30);d=rf(2,9);a=[0,1,2,3].map(k=>s+k*d);h=s+4*d;return opt(h,t(a),[h+1,h-1,h+d,h-d,h+2]);}
 if(j===1){s=rf(60,150);d=rf(3,9);a=[0,1,2,3].map(k=>s-k*d);h=s-4*d;return opt(h,t(a),[h+1,h-1,h+d,h-d,h+2]);}
 if(j===2){s=rf(1,5);r=rf(2,3);a=[0,1,2,3].map(k=>s*Math.pow(r,k));h=s*Math.pow(r,4);return opt(h,t(a),[h+s,h-s,a[3]+r,a[3]*(r+1),h+1]);}
 const x=rf(1,5),y=rf(6,9);s=rf(1,20);a=[s,s+x,s+x+y,s+2*x+y,s+2*x+2*y];h=s+3*x+2*y;return opt(h,t(a),[h+y-x,h+1,h-1,h+x,h-x]);}

function cerita(){const n1=pk(NM_SOAL);let n2=pk(NM_SOAL);while(n2===n1)n2=pk(NM_SOAL);
 const o=pk(BR_SOAL),j=acak(11);let a,b,k,m,h,t,v,p;
 if(j===0){a=rf(15,90);b=rf(10,60);h=a+b;t=n1+' memiliki '+a+' '+o+'. '+n2+' memberinya '+b+' '+o+' lagi. Jumlah '+o+' '+n1+' sekarang adalah ...';return opt(h,t,[h+10,h-10,Math.abs(a-b),h+1,h-1]);}
 if(j===1){a=rf(40,150);b=rf(11,a-10);h=a-b;t='Di dalam keranjang ada '+a+' '+o+'. '+n1+' mengambil '+b+' '+o+'. Sisa '+o+' di keranjang adalah ...';return opt(h,t,[h+10,h-10,a+b,h+1,h-1]);}
 if(j===2){k=rf(3,9);m=rf(4,12);h=k*m;t=n1+' membeli '+k+' bungkus '+o+'. Setiap bungkus berisi '+m+' '+o+'. Banyak '+o+' seluruhnya adalah ...';return opt(h,t,[k+m,h+k,h-m,h+m,h-k]);}
 if(j===3){k=rf(3,9);m=rf(3,12);h=m;t=(k*m)+' '+o+' dibagikan sama banyak kepada '+k+' anak. Setiap anak mendapat ... '+o+'.';return opt(h,t,[m+1,m-1,k,m+2,m-2,k*m-k]);}
 if(j===4){p=rf(2,12)*500;k=rf(2,6);h=p*k;t='Harga sebuah buku tulis '+rp(p)+'. '+n1+' membeli '+k+' buku. Total yang harus dibayar adalah ...';return opt(h,t,[h+500,h-500,h+1000,h-1000,p*(k+1),p+k*500],rp);}
 if(j===5){const by=pk([10000,20000,50000]);p=rf(2,9)*1000+pk([0,500]);h=by-p;t=n1+' membayar '+rp(by)+' untuk membeli sebuah buku seharga '+rp(p)+'. Uang kembaliannya adalah ...';return opt(h,t,[h+500,h-500,h+1000,h-1000,h+5000,h-5000],rp);}
 if(j===6){v=rf(4,9)*10;k=rf(2,5);h=v*k;t='Sebuah mobil melaju dengan kecepatan '+v+' km/jam selama '+k+' jam. Jarak yang ditempuh adalah ... km.';return opt(h,t,[v+k,h+v,h-v,h+10,h-10]);}
 if(j===7){a=rf(8,12);b=rf(2,4);h=a+b;t=b+' tahun yang lalu umur '+n1+' adalah '+a+' tahun. Umur '+n1+' sekarang adalah ... tahun.';return opt(h,t,[a-b,h+1,h-1,a,h+2]);}
 if(j===8){m=rf(70,92);const x=m+rf(-6,6),y=m+rf(-6,6),z=3*m-x-y;t='Nilai ulangan '+n1+' adalah '+x+', '+y+', dan '+z+'. Rata-rata nilai '+n1+' adalah ...';return opt(m,t,[m+1,m-1,m+2,m-2,Math.round((x+y)/2)]);}
 if(j===9){a=pk([4,6,8,12]);b=pk([6,9,10,15]);if(a===b)b=a+6;h=kpk(a,b);t='Lampu merah menyala setiap '+a+' detik dan lampu hijau setiap '+b+' detik. Keduanya menyala bersamaan setiap ... detik.';return opt(h,t,[a*b,gcd(a,b),h+a,h+b,h*2]);}
 k=rf(2,6);m=rf(6,12);const hr=rf(3,7);h=k*m*hr;t='Sebuah toko menjual '+k+' kotak pensil setiap hari. Setiap kotak berisi '+m+' pensil. Dalam '+hr+' hari, banyak pensil yang terjual adalah ...';
 return opt(h,t,[k*m,h+m,h-m,k+m+hr,h+k]);}

function kpkfpb(){const P=[[4,6],[6,8],[8,12],[9,12],[10,15],[12,18],[6,15],[4,10],[14,21],[18,24],[20,30],[8,20],[12,16],[15,25],[16,24],[10,25],[9,15],[6,9],[12,20],[15,20]];
 const p=pk(P),a=p[0],b=p[1],g=gcd(a,b),l=kpk(a,b);
 return acak(2)?opt(l,'KPK dari '+a+' dan '+b+' adalah ...',[g,a*b,l+a,l-g,l*2]):opt(g,'FPB dari '+a+' dan '+b+' adalah ...',[l,1,g*2,g+1,Math.abs(a-b)]);}

const frs=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d;};
function pecahan(){const j=acak(6);let d,a,b,h,k,d1,d2;
 if(j===0){d=pk([5,6,7,8,9,10,12]);a=rf(1,Math.floor(d/2));b=rf(1,d-1-a);if(b<1)b=1;
  h=frs(a+b,d);return optS(h,[frs(a+b,d*2),frs(a*b,d),frs(a+b+1,d),frs(a+b,d+1),frs(Math.abs(a-b)||1,d)],a+'/'+d+' + '+b+'/'+d+' = ?');}
 if(j===1){d1=pk([2,3,4,5]);k=pk([2,3]);d2=d1*k;a=1;b=rf(1,d2-1);if((a*k+b)%d2===0)b=1;
  h=frs(a*k+b,d2);return optS(h,[frs(a+b,d1+d2),frs(a+b,d2),frs(a+b,d1),frs(a*k+b+1,d2),frs(a*k+b,d1)],a+'/'+d1+' + '+b+'/'+d2+' = ?');}
 if(j===2){d=pk([5,6,7,8,9,10,12]);a=rf(4,d-1);b=rf(1,a-1);
  h=frs(a-b,d);return optS(h,[frs(a-b,d*2),frs(a+b,d),frs(a-b,1+d),frs(a-b+1,d),frs(b,d)],a+'/'+d+' − '+b+'/'+d+' = ?');}
 if(j===3){d=pk([2,3,4,5,10]);a=rf(1,d-1);const u=rf(2,10),tot=d*u;h=u*a;
  return opt(h,a+'/'+d+' dari '+tot+' adalah ...',[u,u*(a+1),h+d,h-a,tot-h,h+u]);}
 if(j===4){const F=[[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[3,5,60],[4,5,80],[1,10,10],[3,10,30],[7,10,70],[9,10,90],[1,20,5]],q=pk(F);
  return opt(q[2],'Pecahan '+q[0]+'/'+q[1]+' jika dinyatakan dalam persen adalah ...',[100-q[2],q[2]+5,q[2]-5,q[2]+10,q[2]-10,q[0]*10],x=>x+'%');}
 a=rf(11,59);b=rf(11,59);if(acak(2)){h=a+b;return opt(h,fd(a)+' + '+fd(b)+' = ?',[h+1,h-1,h+10,h-10,h+11],fd);}
 if(a<b){const c=a;a=b;b=c;}h=a-b;if(h<1){a+=5;h=a-b;}return opt(h,fd(a)+' − '+fd(b)+' = ?',[h+1,h-1,h+10,h-10,a+b],fd);}

function bangun(){const j=acak(8);let s,p,l,t,h,al;
 if(j===0){s=rf(3,15);h=4*s;return opt(h,'Keliling persegi dengan panjang sisi '+s+' cm adalah ... cm.',[s*s,2*s,h+4,h-4,s+4]);}
 if(j===1){s=rf(3,15);h=s*s;return opt(h,'Luas persegi dengan panjang sisi '+s+' cm adalah ... cm².',[4*s,2*s,h+s,h-s,h+10]);}
 if(j===2){p=rf(6,20);l=rf(3,p-1);h=p*l;return opt(h,'Luas persegi panjang dengan panjang '+p+' cm dan lebar '+l+' cm adalah ... cm².',[2*(p+l),p+l,h+p,h-l,h+10]);}
 if(j===3){p=rf(6,20);l=rf(3,p-1);h=2*(p+l);return opt(h,'Keliling persegi panjang dengan panjang '+p+' cm dan lebar '+l+' cm adalah ... cm.',[p*l,p+l,h+2,h-2,2*p+l]);}
 if(j===4){al=2*rf(2,10);t=rf(3,12);h=al*t/2;return opt(h,'Luas segitiga dengan alas '+al+' cm dan tinggi '+t+' cm adalah ... cm².',[al*t,al+t,h+t,h-t,h+al]);}
 if(j===5){al=rf(4,15);t=rf(3,10);h=al*t;return opt(h,'Luas jajar genjang dengan alas '+al+' cm dan tinggi '+t+' cm adalah ... cm².',[Math.round(al*t/2),al+t,h+al,h-t,2*(al+t)]);}
 if(j===6){s=rf(2,9);h=s*s*s;return opt(h,'Volume kubus dengan panjang rusuk '+s+' cm adalah ... cm³.',[s*s,3*s,6*s*s,h+s,h-s]);}
 p=rf(3,10);l=rf(2,6);t=rf(2,5);h=p*l*t;return opt(h,'Volume balok dengan panjang '+p+' cm, lebar '+l+' cm, dan tinggi '+t+' cm adalah ... cm³.',[p+l+t,2*(p*l+p*t+l*t),h+p,h-l,p*l]);}

function waktuSatuan(){const j=acak(3);
 if(j===0){const h0=rf(5,16),m0=pk([0,10,15,20,30,40,45,50]),d=pk([20,25,35,40,50,55,70,75,80,95,110,130]);
  const tot=h0*60+m0+d,w=Math.floor(d/60)>0?Math.floor(d/60)+' jam '+(d%60?d%60+' menit':''):d+' menit';
  return optS(jam(tot),[tot+10,tot-10,tot+30,tot-30,tot+60,tot-60,tot+15,tot-15].map(jam),'Kegiatan dimulai pukul '+jam(h0*60+m0)+' dan berlangsung selama '+w.trim()+'. Kegiatan selesai pukul ...');}
 const U=[['kg','g',1000],['km','m',1000],['jam','menit',60],['menit','detik',60],['m','cm',100],['liter','mL',1000],['hari','jam',24],['minggu','hari',7],['tahun','bulan',12]];
 const u=pk(U),n=rf(2,9),f=u[2];
 if(j===1)return opt(n*f,n+' '+u[0]+' = ... '+u[1],[n*f*10,Math.round(n*f/10),n*f+f,n*f-f,n*100,n*10]);
 return opt(n,nf(n*f)+' '+u[1]+' = ... '+u[0],[n*10,Math.round(n/10)+1,n+1,n-1,n*f/10,n*f]);}

function urutan(){let d=[1,2,3,4,5,6,7,8,9];d=kocok(d).slice(0,4);const S=new Set();let g=0;
 while(S.size<4&&g++<200){S.add(Number(kocok(d).join('')));}
 const a=[...S],mx=acak(2)===0,h=mx?Math.max(...a):Math.min(...a);
 const o=kocok(a);return{q:'Bilangan '+(mx?'terbesar':'terkecil')+' di antara bilangan berikut adalah ...',o:o.map(nf),a:o.indexOf(h)};}

function bulat(){const n=rf(1001,9998),j=acak(3),pl=[10,100,1000][j],nm=['puluhan','ratusan','ribuan'][j];
 const h=Math.round(n/pl)*pl;
 return opt(h,'Hasil pembulatan '+nf(n)+' ke '+nm+' terdekat adalah ...',[Math.floor(n/pl)*pl,Math.ceil(n/pl)*pl,Math.round(n/(pl*10))*pl*10,h+pl,h-pl]);}

function sifat(){const j=acak(3);
 if(j===0){const P=[11,13,17,19,23,29,31,37,41,43,47],C=[15,21,25,27,33,35,39,45,49,51,55,57],h=pk(P);
  return optS(String(h),kocok(C).slice(0,3).map(String),'Bilangan prima di antara bilangan berikut adalah ...');}
 if(j===1){const k=rf(3,9),h=k*rf(4,12),w=new Set();let g=0;while(w.size<3&&g++<200){const x=rf(12,110);if(x%k!==0)w.add(x);}
  return optS(String(h),[...w].map(String),'Bilangan berikut yang merupakan kelipatan '+k+' adalah ...');}
 const N=[12,18,20,24,28,30,36,40,48],n=pk(N),fk=[];for(let i=2;i<n;i++)if(n%i===0)fk.push(i);
 const h=pk(fk),w=new Set();let g=0;while(w.size<3&&g++<200){const x=rf(3,n+8);if(n%x!==0)w.add(x);}
 return optS(String(h),[...w].map(String),'Salah satu faktor dari '+n+' adalah ...');}

function kuadrat(){const a=rf(3,15);
 if(acak(2))return opt(a*a,a+'² = ?',[a*2,a*a+a,a*a-a,a*a+10,a*a-10]);
 return opt(a,'√'+(a*a)+' = ?',[a+1,a-1,a*2,Math.round(a*a/2),a+2]);}

/* [bobot, pembuat soal] */
const GEN_SOAL=[
 [5,()=>{const a=rf(12,480),b=rf(12,480),h=a+b;return opt(h,a+' + '+b+' = ?',[h+10,h-10,h+100,h-100,h+1,h-1]);}],
 [5,()=>{const a=rf(60,900),b=rf(11,a-5),h=a-b;return opt(h,a+' − '+b+' = ?',[h+10,h-10,h+100,h-100,a+b,h+1]);}],
 [4,()=>{const a=rf(3,12),b=rf(3,15),h=a*b;return opt(h,a+' × '+b+' = ?',[h+a,h-a,h+b,h-b,h+10,a+b]);}],
 [3,()=>{const a=rf(11,40),b=rf(3,9),h=a*b;return opt(h,a+' × '+b+' = ?',[h+10,h-10,h+a,h-b,h+20,h-20]);}],
 [4,()=>{const b=rf(3,12),c=rf(3,16);return opt(c,(b*c)+' ÷ '+b+' = ?',[c+1,c-1,c+2,c-2,b,c+b]);}],
 [5,hilang],[5,campur],[5,pola],[12,cerita],[4,kpkfpb],[7,pecahan],[6,bangun],[6,waktuSatuan],[3,urutan],[3,bulat],[4,sifat],[2,kuadrat]
];
const GEN_TOTAL=GEN_SOAL.reduce((s,x)=>s+x[0],0);
let _gTerakhir=-1;const _soalBaru=[];
function pilihGen(){let r=acak(GEN_TOTAL);for(let i=0;i<GEN_SOAL.length;i++){r-=GEN_SOAL[i][0];if(r<0)return i;}return 0;}
function matBaru(){let q,gi,n=0;
 do{gi=pilihGen();q=GEN_SOAL[gi][1]();n++;}while(n<12&&(_soalBaru.indexOf(q.q)>=0||(gi===_gTerakhir&&n<5)));
 _gTerakhir=gi;_soalBaru.push(q.q);if(_soalBaru.length>60)_soalBaru.shift();return q;}

return{mat:matBaru};
})();
function soalMat(){return SOALV.mat();}

/* Soal pilihan ganda dari bank teks: kartu diambil dari tumpukan yang diacak, tidak ada soal kembar sebelum tumpukan habis */
function ambilKartu(bk){if(!bk._d||!bk._d.length){const akhir=bk._l;bk._d=kocok(bk.slice());if(bk._d.length>1&&bk._d[bk._d.length-1]===akhir)bk._d.unshift(bk._d.pop());}return bk._l=bk._d.pop();}
function buatSoal(){const t=S.k.soal;if(t==='mat')return soalMat();const bk=t==='en'?BE:t==='jet'?BJ:BP,r=ambilKartu(bk).split('|'),o=kocok(r.slice(1));return{q:r[0],o:o,a:o.indexOf(r[1])};}
/* ===== AKHIR BLOK: SOAL_VARIASI ===== */

const BE=['She ___ to school every day.|goes|go|going|gone','I ___ a book now.|am reading|read|reads|reading','Sugar tastes...|sweet|sour|salty|bitter','Lemon tastes...|sour|sweet|spicy|salty','We wear a ___ when it rains.|raincoat|sweater|swimsuit|scarf','We wear a ___ to protect our head from the sun.|hat|gloves|socks|belt','He ___ football on Sundays.|plays|play|playing|played','They ___ watching TV now.|are|is|am|do','Chili tastes...|spicy|sweet|sour|bland','We wear ___ on our feet.|shoes|a hat|gloves|a scarf','My mother ___ breakfast every morning.|cooks|cook|cooking|cooked','The students are ___ now.|studying|study|studies|studied'];

let siswa='',kunciGame='',S=null;
function validNama(v){v=String(v).replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim();return v.length>=2&&v.length<=40?v:'';}
$('btnMulai').onclick=()=>{const n=validNama($('namaSiswa').value);if(!n){$('pesanHome').textContent='Tulis namamu dulu (2 sampai 40 huruf).';return;}siswa=n;$('pesanHome').textContent='';$('salam').textContent='Halo, '+siswa+'! Pilih permainanmu 🎮';ke('menu');};
$('namaSiswa').addEventListener('keydown',e=>{if(e.key==='Enter')$('btnMulai').click();});
$('btnGanti').onclick=()=>ke('home');
document.addEventListener('click',e=>{const b=e.target.closest('[data-ke]');if(b)ke(b.dataset.ke);});

$('daftarGame').innerHTML=D.map((d,i)=>{const g=d[1]?G[d[1]]:null;return g
 ?'<button class="gm" data-g="'+d[1]+'"><span class="no">#'+(i+1)+'</span><div class="th cv">'+coverGame(d[1])+'</div><b>'+esc(g.j)+'</b><small>Ide: '+esc(d[0])+'</small></button>'
 :'<button class="gm kunci" disabled><span class="no">#'+(i+1)+'</span><div class="th">🔒</div><b>'+esc(d[2])+'</b><small>Ide: '+esc(d[0])+' · menunggu revisi</small></button>';}).join('');
$('daftarGame').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)bukaSetup(b.dataset.g);});

function bukaSetup(k){kunciGame=k;const g=G[k],d=D.find(x=>x[1]===k);
 $('jdlSetup').textContent=g.j;$('bySetup').textContent='Ide permainan dari: '+d[0];$('aturan').textContent=g.a;
 let o='';for(let n=g.min;n<=g.max;n++)o+='<option value="'+n+'">'+n+' pemain</option>';$('jmlPemain').innerHTML=o;
 $('skorSetup').innerHTML='';barisPemain();ke('setup');}
function barisPemain(){const g=G[kunciGame],n=+$('jmlPemain').value;let h='';
 for(let i=0;i<n;i++)h+='<div class="pl"><input maxlength="40" id="pn'+i+'" placeholder="Nama pemain '+(i+1)+'" value="'+(i===0?esc(siswa):'')+'"><select id="pi'+i+'">'+g.ik.map(x=>'<option value="'+x[1]+'">'+esc(x[0])+'</option>').join('')+'</select><select id="pw'+i+'">'+WARNA.map((w,j)=>'<option value="'+w[1]+'"'+(j===i?' selected':'')+'>'+w[0]+'</option>').join('')+'</select></div>';
 $('barisPemain').innerHTML=h;}
$('jmlPemain').onchange=barisPemain;

$('btnMain').onclick=()=>{const g=G[kunciGame],n=+$('jmlPemain').value,ps=[];
 for(let i=0;i<n;i++){const nm=validNama($('pn'+i).value)||('Pemain '+(i+1));ps.push({nama:nm,ik:$('pi'+i).value,w:$('pw'+i).value,pos:0,goal:g.goal,ben:0,sel:false,rank:0,hp:100,tt:0});}
 S={k:g,key:kunciGame,ps:ps,t:0,sel:0,kunci:false,tutup:false,wk:g.mode==='basket'||g.mode==='ikan'?Date.now()+300000:0};clearInterval(window.tm);if(S.wk)window.tm=setInterval(tik,1000);$('jdlMain').textContent=g.j;ke('main');mulaiGiliran();};
$('btnUlang').onclick=()=>bukaSetup(kunciGame);
$('btnKeluar').onclick=()=>{if(S)S.tutup=true;ke('menu');};

function teksNilai(p){const k=S.k;if(k.mode==='panah')return 'nyawa '+p.hp;if(k.mode==='capit')return p.pos+' hadiah';if(k.mode==='basket'||k.mode==='ikan')return p.pos+' poin';if(k.mode==='kerupuk')return p.pos+'/8 termakan';if(k.mode==='piring')return 'sisa '+(p.goal-p.pos)+' piring';if(k.mode==='dadu')return 'petak '+p.pos+'/'+p.goal;return String(bulat(p.pos)).replace('.',',')+k.u;}
function gambar(){$('jalur').innerHTML=S.ps.map((p,i)=>{const k=S.k,pr=Math.min(p.pos/p.goal,1);let v;
 if(k.mode==='kerupuk'){v='<div class="isi">';for(let j=0;j<p.goal;j++)v+=svg('s-krp',j<p.pos?'mati':'');v+='</div>';}
 else if(k.mode==='piring'){v='<div class="isi">';for(let j=0;j<Math.max(p.goal-p.pos,0);j++)v+=svg('s-plt','pl2');v+='</div>';}
 else if(k.mode==='panah'){v='<div class="lt"><svg class="ik kid" viewBox="0 0 40 60" style="left:'+(i?'calc(100% - 34px)':'0')+';color:'+p.w+'"><use href="#'+p.ik+'"/></svg><svg class="ik" viewBox="0 0 80 40" style="width:70px;left:'+(i?'calc(100% - 130px)':'50px')+';transform:'+(i?'scaleX(-1)':'none')+'"><use href="#s-panah"/></svg></div><div style="background:#0006;height:12px;border-radius:6px"><div style="height:12px;border-radius:6px;background:#22c55e;width:'+p.hp+'%"></div></div>';}
 else if(k.mode==='capit'||k.mode==='basket'||k.mode==='ikan'){const n=Math.min(k.mode==='capit'?p.pos:p.ben,12);v='<div class="isi"><svg viewBox="0 0 40 60" style="width:32px;height:50px;color:'+p.w+'"><use href="#'+p.ik+'"/></svg>';for(let j=0;j<n;j++)v+=svg(k.th,'pl2');v+='</div>';}
 else if(S.key==='pohon'){const h=26+pr*54;v='<div class="lt" style="height:'+(h+6)+'px"><svg class="ik" viewBox="0 0 60 80" style="left:calc(50% - '+(h*.375)+'px);width:'+(h*.75)+'px;height:'+h+'px"><use href="#s-pohon"/></svg></div>';}
 else{const kid=p.ik==='s-lk'||p.ik==='s-pr',fin=S.key==='petualangan'?'s-cas':'s-flag';
  v='<div class="lt"><svg class="fin" viewBox="0 0 40 46"><use href="#'+fin+'"/></svg><svg class="ik'+(kid?' kid':'')+'" viewBox="'+(p.ik==='s-jet'?'0 0 90 44':kid?'0 0 40 60':'0 0 80 40')+'" style="left:calc((100% - '+(kid?72:118)+'px)*'+pr+')"><use href="#'+p.ik+'"/></svg></div>';}
 return '<div class="jl'+(i===S.t&&!p.sel?' aktif':'')+'" style="--lb:'+k.lb+';--wr:'+esc(p.w)+'"><div class="nm">'+(p.sel?['','🥇','🥈','🥉','4️⃣'][p.rank]:'')+' '+esc(p.nama)+' · '+teksNilai(p)+'</div>'+v+'</div>';}).join('');}

function mulaiGiliran(){if(S.tutup)return;const p=S.ps[S.t];S.kunci=false;S.q=buatSoal();
 if(S.k.mode==='dadu')S.d=1+acak(6);if(S.k.mode==='ikan'){const r=Math.random();S.ik=r<.04?['Legend',50]:r<.15?['Epic',20]:r<.4?['Rare',10]:['Common',5];}
 $('info').innerHTML='Giliran: <b>'+esc(p.nama)+'</b>'+(S.k.mode==='dadu'?' · 🎲 Dadu: <b>'+S.d+'</b> (benar = maju '+S.d+' petak)':'')+(S.k.mode==='ikan'?' · 🐟 Ikan <b>'+S.ik[0]+'</b> ('+S.ik[1]+' poin)':'')+(S.k.mode==='capit'?' · Giliran ke-'+(p.tt+1)+'/10':'')+(S.k.mode==='panah'?' · menyerang lawan':'')+(S.wk?' · ⏱ <b id="wkt"></b>':'');
 $('soal').textContent=S.q.q;
 $('opsi').innerHTML=S.q.o.map((x,i)=>'<button data-i="'+i+'">'+esc(x)+'</button>').join('');gambar();tik();}
function tik(){if(!S||S.tutup||!S.wk){clearInterval(window.tm);return;}const s=Math.max(0,Math.round((S.wk-Date.now())/1000)),e=$('wkt');if(e)e.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(s<=0)akhirSkor();}
function akhirSkor(){S.tutup=true;clearInterval(window.tm);S.ps.slice().sort((a,b)=>b.pos-a.pos).forEach((p,i)=>{p.rank=i+1;});akhir();}
$('opsi').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b&&S&&!S.kunci)jawab(+b.dataset.i);});

function jawab(i){S.kunci=true;const p=S.ps[S.t],k=S.k,bn=i===S.q.a,bt=$('opsi').children;
 bt[S.q.a].classList.add('benar');if(!bn)bt[i].classList.add('salah');
 if(bn)p.ben++;
 if(k.mode==='basket'){if(bn)p.pos+=2;}else if(k.mode==='ikan'){if(bn)p.pos+=S.ik[1];}else if(k.mode==='panah'){const o=S.ps[1-S.t];o.hp=Math.max(0,o.hp-(bn?30:10));if(o.hp<=0){p.sel=true;p.rank=1;o.sel=true;o.rank=2;S.sel=2;}}else if(k.mode==='capit'){p.tt++;if(bn)p.pos++;}else if(k.mode==='maju')p.pos=bn?bulat(p.pos+k.st):Math.max(0,bulat(p.pos-k.st));
 else if(k.mode==='dadu'){if(bn)p.pos+=S.d;}
 else if(k.mode==='piring'){if(bn)p.pos++;else p.goal++;}
 else if(bn)p.pos++;
 if(p.pos>=p.goal){p.pos=p.goal;p.sel=true;p.rank=++S.sel;}
 gambar();
 setTimeout(()=>{if(S.tutup)return;if(k.mode==='capit'&&S.ps.every(x=>x.tt>=10)){akhirSkor();return;}const sisa=S.ps.filter(x=>!x.sel);
  if(sisa.length<=1){if(sisa[0]){sisa[0].sel=true;sisa[0].rank=++S.sel;}akhir();return;}
  do{S.t=(S.t+1)%S.ps.length;}while(S.ps[S.t].sel);mulaiGiliran();},1000);}

const BONUS=[0,50,30,20,10];
function tabelSkor(arr){return '<tr><th>#</th><th>Nama</th><th>Poin</th></tr>'+(arr.length?arr.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(r.nama)+'</td><td>'+r.poin+'</td></tr>').join(''):'<tr><td colspan="3">Belum ada skor.</td></tr>');}
async function muatSkor(el){el.innerHTML='<tr><td>Memuat...</td></tr>';try{el.innerHTML=tabelSkor(await panggil('publikPapanSkor',kunciGame));}catch(e){el.innerHTML='<tr><td>'+esc(e.message)+'</td></tr>';}}
$('btnSkorSetup').onclick=()=>{$('skorSetup').innerHTML='<table id="tS"></table>';muatSkor($('tS'));};

async function akhir(){const urut=S.ps.slice().sort((a,b)=>a.rank-b.rank);
 urut.forEach(p=>{p.poin=Math.min(p.ben*10+(BONUS[p.rank]||0),1000);});
 $('tblHasil').innerHTML='<tr><th>Juara</th><th>Nama</th><th>Benar</th><th>Poin</th></tr>'+urut.map(p=>'<tr><td>'+p.rank+'</td><td>'+esc(p.nama)+'</td><td>'+p.ben+'</td><td>'+p.poin+'</td></tr>').join('');
 $('pesanHasil').textContent='Menyimpan skor...';$('tblSkor').innerHTML='';ke('hasil');
 try{for(const p of urut)await panggil('publikSimpanSkor',p.nama,S.key,p.poin);$('pesanHasil').textContent='';}
 catch(e){$('pesanHasil').textContent='Skor belum tersimpan: '+e.message;}
 muatSkor($('tblSkor'));}
