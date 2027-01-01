// Studio Gambar: kanvas dengan kuas, krayon, cat air, semprot, ember, cap, dan mode cermin; juga pelajaran langkah demi langkah.
const KW=1280,KH=880;
const ALAT_G=[['spidol','🖊️','Spidol'],['kuas','🖌️','Kuas'],['krayon','🖍️','Krayon'],['air','💧','Cat air'],['semprot','💨','Semprot'],['ember','🪣','Ember'],['cap','🔖','Cap'],['hapus','🧽','Hapus']];
const UKRN=[10,22,44];
const KULIT=[['#f2c9a1','Kulit terang'],['#b9794a','Kulit sawo matang']];
const DASAR_W=['M','K','B','MK','KB','MB','MKB','MP','BP'];
const idHari=()=>IDE[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%IDE.length];
let G={};
KARTU.gambar=i=>svg('0 0 1280 880',rc(0,0,1280,880,'#fff')+GMB[i][1].map((l,q)=>ga(l[1],['#1f5fd0','#e5322d','#2fa24a','#f5841f','#7b3fa8','#25324a'][q],20)).join(''));
function kPalet(){return [['#23212b','Hitam'],['#ffffff','Putih'],...WARNA.map(w=>S.warna[w[0]]||DASAR_W.includes(w[0])?[campur(w[0]),w[1]]:[null,w[1],w[0]]),...KULIT]}
function kLayar(judul,ke,atas,m){layar(judul,ke,`<div class="std">${atas}<div class="alt" id="al"></div><div class="knv"><div class="krt" id="kr"><canvas id="c1" width="${KW}" height="${KH}"></canvas><canvas id="c2" width="${KW}" height="${KH}"></canvas><svg id="gd" viewBox="0 0 ${KW} ${KH}"></svg></div></div><div class="plt2" id="pl"></div></div>`,'gambar','abu');
  G={c:$('#c1'),o:$('#c2'),alat:'spidol',w:'#23212b',u:1,cm:0,rw:[],kotor:false,...m};G.g=G.c.getContext('2d',{willReadFrequently:true});G.v=G.o.getContext('2d');G.g.fillStyle='#fff';G.g.fillRect(0,0,KW,KH);gAlat();gPalet();gUkur();kSentuh();const r=()=>gUkur();addEventListener('resize',r);G.lepas=()=>removeEventListener('resize',r);bersih=()=>{G.lepas();G.tutup&&G.tutup()}}
function gUkur(){const k=$('.knv'),e=$('#kr');if(!k)return;const s=Math.min(k.clientWidth/KW,k.clientHeight/KH);e.style.width=KW*s+'px';e.style.height=KH*s+'px'}
const NCM=['Biasa','Cermin','Kipas'],ICM=['▫️','🦋','❄️'];
function gAlat(){$('#al').innerHTML=ALAT_G.map(([k,i,n])=>`<button class="${G.alat===k?'on':''}" data-a="alG" data-v="${k}"><i>${i}</i>${n}</button>`).join('')+`<button class="${G.cm?'on':''}" data-a="cmG"><i>${ICM[G.cm]}</i>${NCM[G.cm]}</button><button data-a="undoG" ${G.rw.length?'':'disabled'}><i>↩️</i>Batal</button><div class="ukk">${UKRN.map((u,i)=>`<button class="${G.u===i?'on':''}" data-a="ukG" data-v="${i}" aria-label="Ukuran ${i+1}"><b style="width:${8+i*9}px;height:${8+i*9}px"></b></button>`).join('')}</div>`}
function gPalet(){$('#pl').innerHTML=kPalet().map(([w,n,r])=>w?`<button class="${G.w===w?'on':''}" style="background:${w}" data-a="wG" data-v="${w}" aria-label="${n}"></button>`:`<button class="kc2" data-a="kunciG" data-v="${r}" aria-label="Warna terkunci">🔒</button>`).join('')+(G.aksi||'')}
AKSI.alG=v=>{if(v==='cap')return gCap();G.alat=v;sfx('tap');gAlat()};AKSI.ukG=v=>{G.u=+v;sfx('tap');gAlat()};AKSI.cmG=()=>{G.cm=(G.cm+1)%3;sfx('putar');gAlat();toast(['Goresan biasa','Cermin: kiri dan kanan kembar','Kipas: goresanmu berulang enam kali'][G.cm])};
AKSI.wG=v=>{G.w=v;if(G.alat==='hapus')G.alat='spidol';sfx('tap');gAlat();$$('#pl button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
AKSI.kunciG=r=>{sfx('no');toast(`Warna rahasia! Temukan di Lab Warna dengan ${r.length} tetes cat.`)};
function gCap(){sfx('tap');const a=S.cap.map((k,i)=>`<button data-a="pCap" data-v="u${i}">${svgKisi(kisi(k),v=>v==='#'||v==='1'?G.w==='#ffffff'?INK:G.w:'')}</button>`).join('');
  jendela(`<h2>Pilih cap</h2>${a?`<h3>Cap ukiranmu</h3><div class="cps">${a}</div>`:'<p class="soft">Ukir capmu sendiri di Rumah Cetak, lalu pakai di sini.</p>'}<h3>Motif</h3><div class="cps">${Object.keys(MTF).map(k=>`<button data-a="pCap" data-v="m${k}">${svg('0 0 100 100',MTF[k](G.w==='#ffffff'?INK:G.w))}</button>`).join('')}</div><h3>Tamu museum</h3><div class="cps">${S.tamu.map(t=>`<button data-a="pCap" data-v="t${t}">${TAMU(t)}</button>`).join('')}</div><div class="row mid"><button class="btn w" data-a="tutup">Tutup</button></div>`,'lbr')}
AKSI.pCap=v=>{G.cap=v;G.alat='cap';G.cs=null;tutup();gAlat();toast('Ketuk kertas untuk mencap.')};
const capSvg=(v,w)=>v[0]==='t'?TAMU(+v.slice(1)):v[0]==='m'?svg('0 0 100 100',MTF[v.slice(1)](w)):svgKisi(kisi(S.cap[+v.slice(1)]),x=>x==='1'?w:'');
function gSimpanRw(){G.rw.push(G.g.getImageData(0,0,KW,KH));if(G.rw.length>9)G.rw.shift()}
AKSI.undoG=()=>{const r=G.rw.pop();if(!r)return;G.g.putImageData(r,0,0);sfx('angkat');gAlat();G.kotor=true};
// salinan titik menurut mode cermin
const putarT=(x,y)=>{if(!G.cm)return[[x,y]];if(G.cm===1)return[[x,y],[KW-x,y]];const a=[],cx=KW/2,cy=KH/2,dx=x-cx,dy=y-cy;for(let i=0;i<6;i++){const t=i*Math.PI/3,c=Math.cos(t),s=Math.sin(t);a.push([cx+dx*c-dy*s,cy+dx*s+dy*c])}return a};
function goresan(a,b){const A=putarT(a.x,a.y),Z=putarT(b.x,b.y),u=UKRN[G.u],al=G.alat,c=al==='air'?G.v:G.g,d=Math.hypot(b.x-a.x,b.y-a.y);c.lineCap=c.lineJoin='round';
  let lb=u;if(al==='kuas'){const t=Math.max(.35,1.5-d/42);G.lb=(G.lb||u)*.72+u*t*.28;lb=G.lb}if(al==='air')lb=u*1.7;if(al==='hapus')lb=u*1.7;
  A.forEach(([x1,y1],i)=>{const [x2,y2]=Z[i];if(al==='krayon'){const n=Math.ceil(d/(u*.16))+1;c.fillStyle=G.w;for(let k=0;k<n;k++){const t=k/n,px=x1+(x2-x1)*t,py=y1+(y2-y1)*t;for(let q=0;q<5+u*.35;q++){const r=Math.sqrt(Math.random())*u*.56,s=Math.random()*6.283;c.globalAlpha=.3+Math.random()*.5;const z=1.4+Math.random()*2.2;c.fillRect(px+Math.cos(s)*r,py+Math.sin(s)*r,z,z)}}c.globalAlpha=1}
   else if(al==='semprot'){c.fillStyle=G.w;const n=18+u+d;for(let q=0;q<n;q++){const r=Math.random()**.7*u*1.7,s=Math.random()*6.283,t=Math.random();c.globalAlpha=.25+Math.random()*.55;c.beginPath();c.arc(x1+(x2-x1)*t+Math.cos(s)*r,y1+(y2-y1)*t+Math.sin(s)*r,1+Math.random()*2,0,7);c.fill()}c.globalAlpha=1}
   else{c.strokeStyle=al==='hapus'?'#fff':G.w;c.lineWidth=lb;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2+.01,y2);c.stroke()}})}
function ember(x0,y0){x0=Math.round(x0);y0=Math.round(y0);if(x0<0||y0<0||x0>=KW||y0>=KH)return;const im=G.g.getImageData(0,0,KW,KH),d=im.data,i0=(y0*KW+x0)*4,[r,g,b]=[d[i0],d[i0+1],d[i0+2]],w=rgb(G.w);if(Math.abs(r-w[0])+Math.abs(g-w[1])+Math.abs(b-w[2])<4)return;
  const ms=new Uint8Array(KW*KH),sm=p=>{if(ms[p])return false;const i=p*4;return Math.abs(d[i]-r)+Math.abs(d[i+1]-g)+Math.abs(d[i+2]-b)<110},st=[y0*KW+x0];
  while(st.length){let p=st.pop();if(!sm(p))continue;const y=Math.floor(p/KW)*KW;let a=p,z=p;while(a>y&&sm(a-1))a--;while(z<y+KW-1&&sm(z+1))z++;let at=0,bw=0;for(let q=a;q<=z;q++){ms[q]=1;if(q>=KW){const s=sm(q-KW);if(s&&!at)st.push(q-KW);at=s}if(q<KW*(KH-1)){const s=sm(q+KW);if(s&&!bw)st.push(q+KW);bw=s}}}
  // lebarkan satu titik supaya tidak ada tepi putih di dekat garis
  for(let p=0;p<ms.length;p++){if(ms[p]===1||(ms[p-1]===1&&p%KW)||(ms[p+1]===1&&(p+1)%KW)||ms[p-KW]===1||ms[p+KW]===1){const i=p*4;d[i]=w[0];d[i+1]=w[1];d[i+2]=w[2]}}G.g.putImageData(im,0,0)}
async function mencap(p){const k=G.cap+G.w;if(!G.cs||G.ck!==k){G.ck=k;G.cs=await svgImg(capSvg(G.cap,G.w),400,G.cap[0]==='t'?630:400)}const s=[90,150,250][G.u],h=G.cap[0]==='t'?s*1.57:s;gSimpanRw();for(const [x,y] of putarT(p.x,p.y))G.g.drawImage(G.cs,x-s/2,y-h/2,s,h);sfx('palu');gAlat();G.kotor=true}
function kSentuh(){const e=$('#kr');let id=null,l=null;const t=x=>{const r=e.getBoundingClientRect();return{x:(x.clientX-r.left)*KW/r.width,y:(x.clientY-r.top)*KH/r.height}};
  e.addEventListener('pointerdown',x=>{x.preventDefault();if(id!==null)return;const p=t(x);if(G.alat==='cap')return mencap(p);gSimpanRw();G.kotor=true;if(G.alat==='ember'){for(const q of putarT(p.x,p.y))ember(...q);bip(260,0,.25,'sine',.14,420);return gAlat()}
    id=x.pointerId;l=p;G.lb=0;try{e.setPointerCapture(id)}catch(_){}if(G.alat==='air')G.o.className='air';goresan(p,p);lacak(p)});
  e.addEventListener('pointermove',x=>{if(x.pointerId!==id)return;const a=x.getCoalescedEvents?x.getCoalescedEvents():[];for(const q of a.length?a:[x]){const p=t(q);if(Math.hypot(p.x-l.x,p.y-l.y)<2)continue;goresan(l,p);lacak(p,l);l=p}});
  const s=x=>{if(x.pointerId!==id)return;id=null;if(G.alat==='air'){G.g.globalAlpha=.5;G.g.globalCompositeOperation='multiply';G.g.drawImage(G.o,0,0);G.g.globalAlpha=1;G.g.globalCompositeOperation='source-over';G.v.clearRect(0,0,KW,KH);G.o.className=''}gAlat();cekL()};e.addEventListener('pointerup',s);e.addEventListener('pointercancel',s)}
const kJpg=()=>G.c.toDataURL('image/jpeg',.9);
// --- kanvas bebas
const kSimpan=()=>{if(G.bebas&&G.kotor){G.kotor=false;simpanDraf({img:G.c.toDataURL('image/png'),ide:G.ide})}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)kSimpan()});setInterval(()=>{if(G.bebas&&$('#c1'))kSimpan()},20000);
async function kBebas(ide){const d=ide?null:DRAF,i=ide||d&&d.ide||'';kLayar(i?'Ide: '+i:'Kanvas Bebas',()=>ide?rumah():keRuang('gambar'),'',{bebas:1,ide:i,tutup:kSimpan,aksi:'<span class="aks"><button class="btn w s" data-a="ideG">💡 Ide</button><button class="btn w s" data-a="baruG">Kertas baru</button><button class="btn g s" data-a="pajangG">🖼️ Pajang</button></span>'});
  if(d&&d.img){const ini=G,m=new Image();m.onload=()=>{if(G===ini)G.g.drawImage(m,0,0)};m.src=d.img}}
BEBAS.gambar=()=>kBebas();
AKSI.ideG=()=>{sfx('tap');const a=kocok(IDE).slice(0,3);jendela(`<h2>Butuh ide?</h2><p>Coba gambar salah satu ini di kertasmu.</p><div class="bts">${a.map(t=>`<button class="btn w" data-a="pakaiIde" data-v="${esc(t)}">${t}</button>`).join('')}</div><div class="row mid"><button class="btn b s" data-a="ideG">🎲 Ide lain</button><button class="btn w s" data-a="tutup">Tutup</button></div>`)};
AKSI.pakaiIde=v=>{G.ide=v;tutup();$('#head h1').textContent='Ide: '+v;G.kotor=true};
AKSI.baruG=()=>{sfx('tap');jendela('<h2>Mulai kertas baru?</h2><p>Gambar yang belum dipajang akan hilang.</p><div class="row mid"><button class="btn w" data-a="tutup">Tidak jadi</button><button class="btn" data-a="baruYa">Ya, kertas baru</button></div>')};
function kertasBaru(){G.rw=[];G.g.fillStyle='#fff';G.g.fillRect(0,0,KW,KH);G.kotor=false;G.ide='';simpanDraf(null);$('#head h1').textContent='Kanvas Bebas';gAlat()}
AKSI.baruYa=()=>{tutup();kertasBaru()};
AKSI.pajangG=async(v,b)=>{if(!G.rw.length&&!DRAF)return toast('Gambar sesuatu dulu, ya.');b.disabled=true;const ide=G.ide;await pajang(kJpg(),'Gambar',ide||'Gambarku');if(ide&&ide===idHari())catat('ide');konfeti();b.disabled=false;jendela('<h2>Karyamu sudah dipajang!</h2><div class="hsl"><img alt="" src="'+KARYA.at(-1).img+'"></div><div class="row mid"><button class="btn g" data-a="museum">Lihat di Museumku</button><button class="btn b" data-a="baruYa">Kertas baru</button><button class="btn w" data-a="tutup">Lanjutkan gambar ini</button></div>')};
// --- pelajaran langkah demi langkah
MAIN.gambar=i=>{const [n,L]=GMB[i];kLayar(n,()=>keRuang('gambar'),`<div class="lkg"><div id="bb"></div><p id="ty"></p><button class="spk" data-a="baca" aria-label="Bacakan">🔊</button><button class="btn g s" id="lj" data-a="lanjutG">Lanjut</button></div>`,{i,L,k:0,salah:0});gLangkah()};
function gLangkah(){const {L,k}=G;$('#bb').innerHTML=babak(k,L.length+1);if(k<L.length){setTanya(`<b>Langkah ${k+1}.</b> ${L[k][0]}`);$('#gd').innerHTML=`<path id="gp" d="${L[k][1]}"/>`;const p=$('#gp'),n=p.getTotalLength();G.tk=[];for(let s=0;s<n;s+=16){const q=p.getPointAtLength(s);G.tk.push([q.x,q.y,0])}$('#lj').textContent='Lanjut'}
  else{setTanya('<b>Terakhir:</b> warnai sesukamu! Coba alat Ember, Krayon, atau Cat air.');$('#gd').innerHTML='';G.tk=null;$('#lj').textContent='Selesai'}$('#lj').classList.remove('ayo');G.pas=false;G.ingat=false}
function lacak(p,l){if(!G.tk||G.alat==='hapus')return;const n=l?Math.ceil(Math.hypot(p.x-l.x,p.y-l.y)/20):1;for(let k=1;k<=n;k++){const x=l?l.x+(p.x-l.x)*k/n:p.x,y=l?l.y+(p.y-l.y)*k/n:p.y;for(const [a,b] of putarT(x,y))for(const q of G.tk)if(!q[2]&&(q[0]-a)**2+(q[1]-b)**2<2300)q[2]=1}}
function cekL(){if(!G.tk||G.pas)return;if(G.tk.filter(q=>q[2]).length/G.tk.length>.8){G.pas=true;sfx('ok');$('#lj').classList.add('ayo')}}
AKSI.lanjutG=()=>{const {L,k}=G;if(k<L.length){if(!G.pas){if(!G.ingat){G.ingat=true;sfx('no');return toast('Masih ada garis putus-putus yang belum kamu ikuti. Ketuk Lanjut lagi kalau mau lewat.')}G.salah++}sfx('tap');G.k++;return gLangkah()}
  const d=kJpg();selesai('gambar',G.i,G.salah,{html:`<img alt="" src="${d}">`,judul:GMB[G.i][0]+' selesai!',nama:GMB[G.i][0],jenis:'Gambar',img:d})};
