
/* ===== BLOK: JS_COVER (gambar sampul tiap permainan) ===== */
const coverGame=(function(){
const U=(id,x,y,w,h,st)=>'<use href="#'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(st?' style="'+st+'"':'')+'/>';
const star=(x,y,r,f,o)=>{let d='';for(let k=0;k<10;k++){const a=Math.PI/5*k-Math.PI/2,m=k%2?r*.45:r;d+=(k?'L':'M')+(x+m*Math.cos(a)).toFixed(1)+' '+(y+m*Math.sin(a)).toFixed(1);}return '<path d="'+d+'Z" fill="'+(f||'#fde047')+'" opacity="'+(o||1)+'" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>';};
const sparks=(n,seed,col,h)=>{let z=seed,s='';const rn=()=>(z=z*16807%2147483647)/2147483647;for(let k=0;k<n;k++)s+='<circle cx="'+(rn()*236+2).toFixed(0)+'" cy="'+(rn()*(h||70)+4).toFixed(0)+'" r="'+(0.6+rn()*1.3).toFixed(1)+'" fill="'+(col||'#fff')+'" opacity="'+(.4+rn()*.5).toFixed(2)+'"/>';return s;};
const rays=(cx,cy,col,op)=>{let s='';for(let k=0;k<16;k+=1){const a=k*Math.PI/8,b=a+Math.PI/16;s+='<path d="M'+cx+' '+cy+'L'+(cx+300*Math.cos(a)).toFixed(0)+' '+(cy+300*Math.sin(a)).toFixed(0)+'L'+(cx+300*Math.cos(b)).toFixed(0)+' '+(cy+300*Math.sin(b)).toFixed(0)+'Z" fill="'+col+'" opacity="'+op+'"/>';}return s;};
const cloud=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')" fill="#fff" opacity=".92"><ellipse cx="20" cy="12" rx="18" ry="9"/><ellipse cx="34" cy="9" rx="13" ry="9"/><ellipse cx="10" cy="14" rx="10" ry="6"/></g>';
const sun=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.9)+'" fill="#fde047" opacity=".25"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fde047"/><circle cx="'+(x-r*.3)+'" cy="'+(y-r*.3)+'" r="'+(r*.4)+'" fill="#fff" opacity=".5"/>';
const lines=(y,c)=>'<g stroke="'+c+'" stroke-width="2.5" stroke-linecap="round" opacity=".7"><path d="M4 '+y+'H40M14 '+(y+9)+'H52M2 '+(y+18)+'H34"/></g>';
const SC={
 pancasila:{c1:'#93c5fd',c2:'#1d4ed8',m:'PANCASILA',mc:'#b91c1c',
  b:rays(120,70,'#fff',.1)+star(120,58,56,'#fbbf24',.35)+star(120,58,34,'#fde047',.5)+sparks(26,3,'#fff')+U('s-lk',12,64,38,57,'color:#ef4444')+U('s-pr',190,64,38,57,'color:#ec4899')+U('s-bom',72,44,96,48)+star(52,40,8)+star(188,36,7)+star(210,22,5)},
 sheeva:{c1:'#1e1b4b',c2:'#6d28d9',m:'MATEMATIKA',mc:'#2563eb',
  b:sparks(50,7,'#fff',110)+'<circle cx="196" cy="42" r="21" fill="#f97316"/><circle cx="190" cy="36" r="6" fill="#fdba74" opacity=".7"/><ellipse cx="196" cy="42" rx="35" ry="8" fill="none" stroke="#fde68a" stroke-width="3" transform="rotate(-18 196 42)"/><circle cx="34" cy="100" r="11" fill="#38bdf8"/><circle cx="30" cy="96" r="3" fill="#fff" opacity=".5"/>'+U('s-roket',46,40,108,54)+U('s-astro',166,74,50,50)+star(24,40,6)+star(150,22,5)},
 sambung:{c1:'#6ee7b7',c2:'#047857',m:'B. INDONESIA',mc:'#16a34a',
  b:rays(120,70,'#fff',.12)+sparks(18,11,'#fff')+U('s-kata',46,26,148,74)+U('s-boy',4,46,54,76)+U('s-girl',182,46,54,76)},
 tebak:{c1:'#a7f3d0',c2:'#0d9488',m:'B. INDONESIA',mc:'#16a34a',
  b:rays(120,70,'#fff',.12)+sparks(18,5,'#fff')+U('s-tanya',44,22,152,76)+U('s-kidl',6,48,42,77,'color:#2563eb')+U('s-kidp',192,48,42,77,'color:#ec4899')+'<text x="62" y="40" font-size="16" font-weight="800" fill="#fde047" stroke="#0f766e" stroke-width=".8">?</text><text x="176" y="96" font-size="14" font-weight="800" fill="#fde047" stroke="#0f766e" stroke-width=".8">?</text>'},
 mobil:{c1:'#38bdf8',c2:'#e0f2fe',m:'MATEMATIKA',mc:'#2563eb',
  b:sun(206,36,14)+cloud(18,20,.8)+cloud(130,10,.6)+'<path d="M0 94L36 58L66 82L108 46L150 86L192 62L240 94V130H0Z" fill="#64748b"/><path d="M108 46L96 60L108 56L118 62Z" fill="#fff" opacity=".8"/><rect y="96" width="240" height="34" fill="#334155"/><path d="M0 114H240" stroke="#fde047" stroke-width="3" stroke-dasharray="16 12"/>'+lines(70,'#fff')+U('s-car2',64,58,128,51,'color:#ef4444')},
 jet:{c1:'#0ea5e9',c2:'#e0f2fe',m:'B. INDONESIA',mc:'#16a34a',
  b:cloud(10,74,1.1)+cloud(150,84,1)+cloud(170,14,.7)+'<path d="M0 92Q70 84 120 62" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".75" fill="none"/>'+U('s-jet2',52,26,172,61)+sparks(8,2,'#fff',60)},
 lari:{c1:'#fb923c',c2:'#b91c1c',m:'MATEMATIKA',mc:'#2563eb',
  b:rays(120,60,'#fff',.1)+'<rect y="80" width="240" height="50" fill="#b45309"/><g stroke="#fff" stroke-width="2" opacity=".75"><path d="M0 94H240M0 108H240M0 122H240"/></g>'+lines(60,'#fff')+U('s-runl',46,30,54,76,'color:#2563eb')+U('s-runp',106,34,54,76,'color:#ec4899')+U('s-flag',196,58,34,40)},
 pohon:{c1:'#7dd3fc',c2:'#bbf7d0',m:'PANCASILA',mc:'#b91c1c',
  b:sun(208,30,14)+cloud(14,16,.8)+'<path d="M0 96Q60 66 120 92T240 86V130H0Z" fill="#4ade80"/><rect y="104" width="240" height="26" fill="#65a30d"/>'+U('s-pohon',14,46,44,59)+U('s-pohon',88,24,64,86)+U('s-pohon',180,50,40,54)+'<g fill="#16a34a"><circle cx="70" cy="110" r="4"/><circle cx="162" cy="112" r="4"/><circle cx="130" cy="116" r="3"/></g>'},
 kerupuk:{c1:'#fde68a',c2:'#b45309',m:'MATEMATIKA',mc:'#2563eb',
  b:rays(120,60,'#fff',.1)+'<path d="M0 8H240" stroke="#78350f" stroke-width="2.5"/>'+U('s-kidl',22,56,42,77,'color:#2563eb')+U('s-kidp',100,56,42,77,'color:#ec4899')+U('s-kidl',178,56,42,77,'color:#16a34a')+'<g stroke="#78350f" stroke-width="1.6"><path d="M43 8V36M121 8V36M199 8V36"/></g>'+U('s-krp',20,34,46,38)+U('s-krp',98,34,46,38)+U('s-krp',176,34,46,38)},
 capit:{c1:'#a5b4fc',c2:'#4338ca',m:'MATEMATIKA',mc:'#2563eb',
  b:rays(120,60,'#fff',.1)+sparks(20,9,'#fff')+U('s-capit',50,22,140,70)+'<g stroke="#fff" stroke-width=".8"><circle cx="30" cy="112" r="8" fill="#ef4444"/><circle cx="52" cy="118" r="7" fill="#facc15"/><circle cx="188" cy="118" r="7" fill="#22c55e"/><circle cx="210" cy="112" r="8" fill="#ec4899"/></g>'+U('s-lk',84,86,30,45,'color:#2563eb')+U('s-pr',128,86,30,45,'color:#ec4899')+star(24,48,6)+star(216,50,6)},
 catur:{c1:'#a16207',c2:'#422006',m:'IPAS',mc:'#0d9488',
  b:(function(){let s='';for(let r=0;r<2;r++)for(let c=0;c<12;c++)s+='<rect x="'+(c*20)+'" y="'+(90+r*20)+'" width="20" height="20" fill="'+((r+c)%2?'#7a4a22':'#f6e2bb')+'"/>';return s;})()+sparks(24,13,'#fde68a',80)+U('s-catur',44,16,152,76)+star(24,44,6)+star(216,40,6)},
 piring:{c1:'#fecdd3',c2:'#be123c',m:'MATEMATIKA',mc:'#2563eb',
  b:rays(120,60,'#fff',.12)+U('s-kidl',10,26,42,77,'color:#2563eb')+U('s-kidp',188,26,42,77,'color:#ec4899')+'<rect y="92" width="240" height="38" fill="#7c2d12"/><rect y="92" width="240" height="5" fill="#a16207"/>'+U('s-plt',40,66,62,43)+U('s-plt',40,58,62,43)+U('s-plt',90,70,62,43)+U('s-plt',90,62,62,43)+U('s-plt',90,54,62,43)+U('s-plt',142,66,62,43)},
 petualangan:{c1:'#86efac',c2:'#15803d',m:'MATEMATIKA',mc:'#2563eb',
  b:cloud(80,10,.8)+cloud(150,22,.6)+'<path d="M-5 120C50 120 60 96 100 98S160 96 176 84" stroke="#fde68a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-5 120C50 120 60 96 100 98S160 96 176 84" stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 6" fill="none"/>'+U('s-cas',168,22,60,70)+'<g transform="rotate(-12 38 38)"><rect x="20" y="20" width="36" height="36" rx="7" fill="#fff" stroke="#334155" stroke-width="2"/><g fill="#111"><circle cx="29" cy="29" r="3.2"/><circle cx="47" cy="29" r="3.2"/><circle cx="38" cy="38" r="3.2"/><circle cx="29" cy="47" r="3.2"/><circle cx="47" cy="47" r="3.2"/></g></g>'+U('s-lk',74,66,28,42,'color:#2563eb')+U('s-pr',104,70,28,42,'color:#ec4899')},
 basket:{c1:'#fdba74',c2:'#c2410c',m:'B. INGGRIS',mc:'#7c3aed',
  b:rays(120,60,'#fff',.1)+'<rect y="102" width="240" height="28" fill="#b45309"/><path d="M0 102H240" stroke="#fde68a" stroke-width="2"/>'+U('s-bola',58,20,124,62)+U('s-bkl',6,42,48,80,'color:#2563eb')+U('s-bkp',186,42,48,80,'color:#ec4899')+sparks(14,17,'#fff',60)},
 ikan:{c1:'#67e8f9',c2:'#0e7490',m:'B. INGGRIS',mc:'#7c3aed',
  b:'<g fill="#fff" opacity=".35"><circle cx="30" cy="30" r="4"/><circle cx="40" cy="48" r="2.5"/><circle cx="210" cy="30" r="3.5"/></g><path d="M0 40Q30 32 60 40T120 40T180 40T240 40V130H0Z" fill="#0891b2" opacity=".45"/><path d="M0 100Q30 92 60 100T120 100T180 100T240 100V130H0Z" fill="#164e63" opacity=".55"/>'+U('s-ikan',60,38,100,50)+U('s-fsh',16,84,62,31,'color:#38bdf8')+U('s-fsl',144,50,92,81)+star(40,40,6)},
 panah:{c1:'#bbf7d0',c2:'#4d7c0f',m:'MATEMATIKA',mc:'#2563eb',
  b:cloud(20,14,.8)+'<rect y="104" width="240" height="26" fill="#3f6212"/><path d="M178 90L168 116M202 90L212 116" stroke="#78350f" stroke-width="3"/><circle cx="190" cy="62" r="36" fill="#fff" stroke="#334155" stroke-width="1.5"/><circle cx="190" cy="62" r="28" fill="#ef4444"/><circle cx="190" cy="62" r="20" fill="#fff"/><circle cx="190" cy="62" r="12" fill="#ef4444"/><circle cx="190" cy="62" r="5" fill="#facc15"/>'+U('s-panah',6,46,96,48)+U('s-arw',58,54,134,16)},
 pvz:{c1:'#bef264',c2:'#14532d',m:'MATEMATIKA',mc:'#2563eb',
  b:(function(){let s='';for(let k=0;k<6;k++)s+='<rect y="'+(k*22)+'" width="240" height="22" fill="'+(k%2?'#65a30d':'#84cc16')+'" opacity=".55"/>';return s;})()+sun(210,24,12)+U('s-zombi',66,30,150,75)+'<path d="M28 120V84" stroke="#15803d" stroke-width="5"/><g fill="#facc15"><circle cx="28" cy="72" r="14"/></g><circle cx="28" cy="72" r="7" fill="#78350f"/><circle cx="52" cy="100" r="11" fill="#22c55e" stroke="#14532d"/><rect x="58" y="97" width="14" height="7" rx="3" fill="#16a34a" stroke="#14532d"/><path d="M52 111V122" stroke="#15803d" stroke-width="4"/>'}
};
function cover(k){const g=SC[k];if(!g)return '';const id='cg'+k;
 return '<svg class="cvs" viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+g.c1+'"/><stop offset="1" stop-color="'+g.c2+'"/></linearGradient><linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs><rect width="240" height="130" fill="url(#'+id+')"/>'+g.b+'<rect width="240" height="130" fill="url(#'+id+'s)"/><rect x="6" y="6" width="'+(g.m.length*5.6+14)+'" height="15" rx="7.5" fill="'+g.mc+'" stroke="#fff" stroke-width="1.2"/><text x="13" y="16.6" font-size="8" font-weight="800" fill="#fff" font-family="Baloo 2,system-ui,sans-serif">'+g.m+'</text></svg>';}
return cover;
})();
/* ===== AKHIR BLOK: JS_COVER ===== */
