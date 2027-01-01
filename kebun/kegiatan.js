// Alat bersama dan semua kegiatan. Tiap kegiatan menerima selesai(jumlahSalah).
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const besar=s=>s[0].toUpperCase()+s.slice(1);
const on=(s,f)=>($('#modal').hidden?$$(s):[...$('#modal').querySelectorAll(s)]).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
let GEN=0;const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
const PUJI=['Tepat sekali!','Hebat!','Betul!','Pintar!','Kamu teliti!'];
const pakan=k=>{const e=PAKAN[k][1];return G[e]?satwa(e):`<i class="em">${e}</i>`};
const latar=(z,k='')=>`<svg class="lt ${k}" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${AWAN(160,80,1)}${AWAN(680,110,.8)}${LAND[z]}</svg>`;

// panggung: pemandangan di atas, papan jawaban di bawah
function panggung(z,o={}){app.innerHTML=`<div class="pg ${o.k||''}">${z?latar(z,o.buram?'bur':''):''}<div class="tny"><p id="ty"></p><button class="spk" id="sp" aria-label="Bacakan">🔊</button></div><div class="st" id="st"></div><div class="bw"><p id="ps" class="psn" hidden></p><div id="ak"></div></div></div>`;
 on('#sp',()=>baca($('#ty').innerHTML+($('#ps').hidden?'':'. '+$('#ps').innerHTML)))}
const tanya=h=>{$('#ty').innerHTML=h};
function pesan(m,k=''){const p=$('#ps');if(!p)return;p.hidden=!m;p.className='psn '+k;p.innerHTML=m||''}
const lanjut=(f,t='Lanjut ▶')=>{$('#ak').innerHTML=`<div class="row mid"><button class="btn g" id="nx">${t}</button></div>`;on('#nx',f)};
// pilihan ganda umum: ops=[{h,ok}], ya(salah), petunjuk bila salah
function pilihan(ops,{ya,salahnya,k=''}){let s=0;$('#ak').innerHTML=`<div class="ops ${k} n${ops.length}">${ops.map((o,i)=>`<button data-o="${i}" ${o.ok?'data-ok="1"':''}>${o.h}</button>`).join('')}</div>`;
 on('[data-o]',b=>{const o=ops[b.dataset.o];if(o.ok){b.classList.add('ok');$$('[data-o]').forEach(x=>x.disabled=true);sfx('ok');nanti(()=>ya(s),650)}else{s++;b.classList.add('bad');b.disabled=true;sfx('no');pesan(o.m||salahnya||'Belum tepat. Coba pilih yang lain.','no')}})}
const soal3=(q,ya,hint)=>{tanya(q[0]);pilihan(acak([{h:q[1],ok:1},{h:q[2]},{h:q[3]}]),{k:'pj',salahnya:hint||'Belum tepat. Pikirkan lagi, ya.',ya:s=>{pesan(`<b>${pick(PUJI)}</b> ${q[4]}`,'ya');lanjut(()=>ya(s))}})};

// ---------- rantai makanan ----------
function kRantai(selesai,o={}){const L=acak(RANTAI).slice(0,2);let r=0,tot=0;
 const ronde=()=>{const c=L[r],n=c.l.length,isi=Array(n).fill(-1),baki=acak(c.l.map((_,i)=>i));let salah=null;panggung(c.z,{buram:1});tanya(`Susun rantai makanan ${c.n}. Mulai dari <b>tumbuhan atau makhluk hijau</b>, lalu siapa yang memakannya.`);
  const gb=()=>{$('#st').innerHTML=`<div class="rt n${n}">${isi.map((x,i)=>`${i?'<i class="pn">➜</i>':''}<button class="slt ${x<0?'':'isi'} ${salah&&salah[i]?'bad':''}" data-s="${i}">${x<0?(i?'?':'🌱'):satwa(c.l[x])+`<b>${c.nm[x]}</b>`}</button>`).join('')}</div>`;
   $('#ak').innerHTML=`<div class="bki">${baki.filter(x=>!isi.includes(x)).map(x=>`<button data-b="${x}">${satwa(c.l[x])}<b>${c.nm[x]}</b></button>`).join('')}</div>`;
   on('[data-b]',b=>{salah=null;isi[isi.indexOf(-1)]=+b.dataset.b;sfx('taruh');gb();if(!isi.includes(-1))cek()});on('[data-s]',b=>{if(isi[b.dataset.s]<0)return;salah=null;isi[b.dataset.s]=-1;gb()})};
  const cek=()=>{if(isi.every((x,i)=>x===i)){sfx('ok');$$('.slt').forEach(b=>{b.onclick=null;b.classList.add('ok')});pesan(`<b>${pick(PUJI)}</b> Tanda panah berarti “dimakan oleh”. Energi berpindah dari ${c.nm[0].toLowerCase()} sampai ke ${c.nm[n-1].toLowerCase()}.`,'ya');lanjut(hilang)}
   else{tot++;sfx('no');salah=isi.map((x,i)=>x!==i);gb();pesan(`Kotak merah belum tepat. ${isi[0]!==0?'Rantai makanan selalu dimulai dari yang membuat makanannya sendiri.':'Tanyakan: siapa yang memakan siapa?'}`,'no');nanti(()=>{isi.forEach((x,i)=>{if(x!==i)isi[i]=-1});salah=null;gb()},1500)}};
  const hilang=()=>{const x=n>2?ri(1,n-2):1,mg=Math.random()<.5,t=mg?x-1:x+1;pesan('');
   const pop=(k,a)=>`<div class="pop ${k===x&&!a?'hl':''}"><b>${c.nm[k]}</b><span>${Array.from({length:a},(_,i)=>`<em style="animation-delay:${i*.05}s">${satwa(c.l[k])}</em>`).join('')||'<i class="ksg">Tidak ada</i>'}</span></div>`;
   const pl=(a)=>{$('#st').innerHTML=`<div class="pops">${[x-1,x,x+1].map((k,i)=>pop(k,a[i])).join('')}</div>`};pl([4,0,4]);
   tanya(`Bayangkan semua <b>${c.nm[x].toLowerCase()}</b> hilang. Apa yang terjadi pada <b>${c.nm[t].toLowerCase()}</b>?`);
   pilihan([{h:'📈 Makin banyak',ok:mg},{h:'📉 Makin sedikit',ok:!mg},{h:'🟰 Tetap sama'}],{k:'pj',salahnya:mg?`Ingat, ${c.nm[x].toLowerCase()} memakan ${c.nm[t].toLowerCase()}. Kalau pemakannya tidak ada...`:`Ingat, ${c.nm[x].toLowerCase()} adalah makanan ${c.nm[t].toLowerCase()}. Kalau makanannya habis...`,
    ya:s=>{tot+=s;pl([9,0,1]);pesan(`<b>Benar!</b> ${c.nm[x-1]} makin banyak karena tidak ada yang memakannya, sedangkan ${c.nm[x+1].toLowerCase()} kehabisan makanan. Semua makhluk hidup saling membutuhkan.`,'ya');lanjut(()=>{r++;r<L.length?ronde():selesai(tot)})}})};
  gb()};ronde()}

// ---------- siklus hidup ----------
function kSiklus(selesai){const L=acak(SIKLUS).slice(0,2);let r=0,tot=0;
 const ronde=()=>{const c=L[r],n=c.l.length,isi=Array(n).fill(-1),baki=acak(c.l.map((_,i)=>i));let salah=null;panggung(c.z,{buram:1});tanya(`Susun siklus hidup <b>${c.n}</b> searah panah, mulai dari nomor 1.`);
  const gb=()=>{$('#st').innerHTML=`<div class="skl"><svg viewBox="0 0 200 200" class="pth"><circle cx="100" cy="100" r="72" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="13 10" class="ptr"/></svg><div class="tgh">${isi.includes(-1)?'🔄':satwa(c.l[n-1][0])}</div>${isi.map((x,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return `<button class="slt ${x<0?'':'isi'} ${salah&&salah[i]?'bad':''}" data-s="${i}" style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%"><u>${i+1}</u>${x<0?'':satwa(c.l[x][0])+`<b>${c.l[x][1]}</b>`}</button>`}).join('')}</div>`;
   $('#ak').innerHTML=`<div class="bki">${baki.filter(x=>!isi.includes(x)).map(x=>`<button data-b="${x}">${satwa(c.l[x][0])}<b>${c.l[x][1]}</b></button>`).join('')}</div>`;
   on('[data-b]',b=>{salah=null;isi[isi.indexOf(-1)]=+b.dataset.b;sfx('taruh');gb();if(!isi.includes(-1))cek()});on('[data-s]',b=>{if(isi[b.dataset.s]<0)return;isi[b.dataset.s]=-1;salah=null;gb()})};
  const cek=()=>{if(isi.every((x,i)=>x===i)){sfx('ok');$$('.slt').forEach(b=>{b.onclick=null;b.classList.add('ok')});pesan(`<b>${pick(PUJI)}</b> ${besar(c.l.map(x=>x[1]).join(' → '))}, lalu bertelur lagi. Siklusnya berputar terus.`,'ya');lanjut(c.j<0?habis:jenis)}
   else{tot++;sfx('no');salah=isi.map((x,i)=>x!==i);gb();pesan('Yang merah belum tepat. Bayangkan ia tumbuh dari yang paling muda.','no');nanti(()=>{isi.forEach((x,i)=>{if(x!==i)isi[i]=-1});salah=null;gb()},1500)}};
  const jenis=()=>{pesan('');tanya(`Siklus hidup ${c.n} termasuk yang mana?`);pilihan(JENIS_S.map(([h,m],i)=>({h,ok:i===c.j,m})),{k:'pj',ya:s=>{tot+=s;pesan(`<b>Benar!</b> ${JENIS_S[c.j][1]}`,'ya');lanjut(habis)}})};
  const habis=()=>{r++;r<L.length?ronde():selesai(tot)};gb()};ronde()}

// ---------- cocok tubuh ----------
function kTubuh(selesai){const P=acak(TUBUH);let r=0,tot=0;
 const ronde=()=>{const q=P.slice(r*4,r*4+4),ok=[];let kn=[0,1,2,3];while(kn.some((x,i)=>x===i))kn=acak(kn);let pil=-1;panggung('hutan',{buram:1});tanya('Ketuk bagian tubuh satwa, lalu ketuk <b>gunanya</b>.');
  const gb=(bd=-1)=>{$('#st').innerHTML=`<div class="jdh"><div>${q.map((x,i)=>`<button data-l="${i}" class="${ok.includes(i)?'ok':pil===i?'on':''}">${satwa(x[0])}<b>${x[1]}</b></button>`).join('')}</div><div>${kn.map(i=>`<button data-r="${i}" class="${ok.includes(i)?'ok':bd===i?'bad':''}">${besar(q[i][2])}</button>`).join('')}</div></div>`;
   on('[data-l]',b=>{const i=+b.dataset.l;if(ok.includes(i))return;pil=i;gb()});
   on('[data-r]',b=>{const i=+b.dataset.r;if(ok.includes(i))return;if(pil<0)return pesan('Ketuk dulu salah satu satwa di kiri.');if(i===pil){ok.push(i);pil=-1;sfx('ok');gb();pesan(`<b>${q[i][1]}</b> ${SW[q[i][0]].n} berguna untuk ${q[i][2]}.`,'ya');if(ok.length===4)lanjut(()=>{r++;r<2?ronde():selesai(tot)})}else{tot++;sfx('no');gb(i);pesan(`Belum cocok. Bayangkan ${SW[q[pil][0]].n} sedang memakai bagian tubuh itu.`,'no')}})};gb()};ronde()}

// ---------- petak umpet (kamuflase) ----------
const ADEGAN=[
 {n:'dedaunan',bg:'#3f8a45',l:['belalang','katak','bunglon','ulat'],w:['#5fae4a','#6bb34a','#57a033','#7cc142','#4f9a3f'],b:(x,y,c,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(1.150)">${`<path d="M0 0C24-36 74-34 96 0C74 30 24 32 0 0Z" fill="${c}"/><path d="M4 0H84M30 0l14-14M52 0l14-13M32 0l14 13M54 0l13 12" stroke="${shade(c,-.2)}" stroke-width="3" fill="none"/>`}</g>`,f:'Belalang, katak, bunglon, dan ulat hijau mirip daun.'},
 {n:'rumput kering',bg:'#c98f35',l:['harimau','rusa','ular','komodo'],w:['#d99a3a','#e0ac4a','#c98a2c','#e6bd6a','#b5772a'],b:(x,y,c,r)=>`<path d="M0 0C-4-60 ${r/6}-110 ${r/3}-150C${r/4+10}-90 18-50 20 0Z" fill="${c}" transform="translate(${x} ${y+60})"/>`,f:'Loreng harimau dan warna cokelat rusa mirip rumput kering.'},
 {n:'pasir dan kerikil',bg:'#e3c68d',l:['kepiting','siput','kura'],w:['#d3b077','#c9a46a','#ecd5a4','#bd9a63','#dcc08a'],b:(x,y,c,r)=>`<ellipse cx="${x}" cy="${y}" rx="${38+r%17}" ry="${26+r%11}" fill="${c}" transform="rotate(${r%40} ${x} ${y})"/><ellipse cx="${x-9}" cy="${y-8}" rx="10" ry="5" fill="#fff" opacity=".25"/>`,ganti:s=>s.replace(/#e8604a|#c9683f/g,'#cfa868').replace(/#f28470|#e08a53/g,'#e0c088').replace(/#d9503a|#c93e2c|#9a4526/g,'#b08a50').replace(/#7a9a4a|#94b35a/g,'#c2a368').replace(/#7a5a34|#a87f48|#98713f/g,'#b5925a').replace(/#f2c48b/g,'#e6cb98'),f:'Warna kepiting pasir, siput, dan kura-kura bisa mirip pasir dan batu.'}];
function kUmpet(selesai){const L=acak(ADEGAN).slice(0,2);let r=0,tot=0;
 const ronde=()=>{const a=L[r],N=5;panggung('',{k:'penuh'});const A=$('#st').clientWidth/Math.max(1,$('#st').clientHeight),W=Math.round(Math.sqrt(560000*A)),H=Math.round(560000/W),P=[];let g=0;while(P.length<N&&g++<3000){const x=ri(75,W-75),y=ri(100,H-65);if(P.every(p=>Math.hypot(p[0]-x,p[1]-y)>(g<1500?190:130)))P.push([x,y])}
  const daun=[];for(let i=0;i<120;i++)daun.push([ri(-30,W),ri(-10,H+10),pick(a.w),ri(0,359)]);
  const sis=P.map((p,i)=>{const k=a.l[i%a.l.length];return {k,p,f:Math.random()<.5}});let dpt=0,ms=0;
  const gs=(s,i)=>`<g class="umpt" data-u="${i}" transform="translate(${s.p[0]-66} ${s.p[1]-54}) scale(1.1)"><g ${s.f?'transform="translate(120 0) scale(-1 1)"':''}>${(a.ganti||(x=>x))(G[s.k]())}</g><rect x="0" y="0" width="120" height="100" fill="transparent"/></g>`;
  const jauh=d=>P.every(p=>{const dx=d[0]+(a.n==='dedaunan'?50*Math.cos(d[3]*Math.PI/180):0)-p[0],dy=d[1]+(a.n==='dedaunan'?50*Math.sin(d[3]*Math.PI/180):0)-p[1];return Math.hypot(dx,dy*1.15)>(a.n==='rumput kering'?88:74)});
  $('#st').innerHTML=`<svg class="ump" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="background:${a.bg}">${daun.slice(0,70).map(d=>a.b(...d)).join('')}${sis.map(gs).join('')}<g style="pointer-events:none">${daun.slice(70).filter(jauh).map(d=>a.b(...d)).join('')}</g></svg>`;
  const hit=()=>tanya(`Ada <b>${N} satwa</b> yang menyamar di ${a.n}. Ketuk semuanya! Ketemu: ${dpt} dari ${N}`);hit();
  const bantu=()=>{$('#ak').innerHTML='<div class="row mid"><button class="btn y s" id="bt">💡 Bantuan</button></div>';on('#bt',()=>{const s=$$('.umpt:not(.dpt)')[0];if(s){s.classList.add('goy');tot++;nanti(()=>s.classList.remove('goy'),1600)}})};bantu();
  $('.ump').onclick=e=>{const g=e.target.closest('.umpt');if(!g||g.classList.contains('dpt')){if(!g&&++ms%6===0)pesan('Perhatikan bentuk mata dan kakinya.');return}g.classList.add('dpt');g.parentNode.appendChild(g);dpt++;sfx('ok');hit();pesan(`Ketemu! Itu ${{bunglon:'bunglon',ulat:'ulat'}[a.l[+g.dataset.u%a.l.length]]||SW[a.l[+g.dataset.u%a.l.length]].n.toLowerCase()}.`,'ya');
   if(dpt===N){pesan(`<b>Semua ketemu!</b> ${a.f} Menyamar dengan warna atau pola sekitar disebut <b>kamuflase</b>. Gunanya untuk bersembunyi dari pemangsa atau mengintai mangsa.`,'ya');lanjut(()=>{r++;r<2?ronde():selesai(Math.max(0,tot-1))})}}};ronde()}

// ---------- pilah sampah ----------
function kSampah(selesai){const o=x=>SAMPAH.filter(s=>s[2]===x),L=acak([...acak(o(0)).slice(0,4),...acak(o(1)).slice(0,4),...acak(o(2)).slice(0,2)]);let k=0,tot=0;panggung('laut',{buram:1});
 const gb=()=>{const s=L[k];tanya(`Ke wadah mana <b>${s[1]}</b> harus dibuang? (${k+1} dari ${L.length})`);$('#st').innerHTML=`<div class="smp"><button id="brg" aria-label="${s[1]}">${s[0]}<b>${besar(s[1])}</b></button></div>`;
  $('#ak').innerHTML=`<div class="wdh">${WADAH.map((w,i)=>`<button data-w="${i}" style="--c:${w[1]}"><svg viewBox="0 0 100 92"><path d="M12 24H88L80 90H20Z" fill="${w[1]}"/><rect x="6" y="14" width="88" height="12" rx="6" fill="${shade(w[1],-.22)}"/><path d="M36 14Q36 4 50 4T64 14" fill="none" stroke="${shade(w[1],-.22)}" stroke-width="6"/><path d="M34 38L38 78M50 38V78M66 38L62 78" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/></svg>${w[0]}</button>`).join('')}</div>`;
  const buang=i=>{if(i===s[2]){sfx('ok');$('#brg').classList.add('msk');$$('[data-w]').forEach(b=>b.disabled=true);pesan(`<b>${pick(PUJI)}</b> ${WADAH[i][2]}`,'ya');nanti(()=>{k++;if(k<L.length){gb();return}$('#st').innerHTML=`<div class="smp"><span class="bsr">${satwa('penyu')}</span></div>`;tanya('Pantai bersih lagi!');pesan('Sampah organik bisa diolah menjadi <b>kompos</b> untuk kebunmu. Kalau bisa, kurangi dulu sampahnya, lalu pakai ulang, baru daur ulang.','ya');lanjut(()=>selesai(tot))},1100)}
   else{tot++;sfx('no');pesan(`Belum tepat. ${WADAH[s[2]][2]} Wadah yang mana, ya?`,'no')}};
  on('[data-w]',b=>buang(+b.dataset.w));
  $('#brg').onpointerdown=e=>{e.preventDefault();const b=$('#brg'),x0=e.clientX,y0=e.clientY;b.classList.add('srt');const mv=v=>{b.style.transform=`translate(${v.clientX-x0}px,${v.clientY-y0}px)`},up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!b.isConnected)return;b.classList.remove('srt');b.style.pointerEvents='none';const t=document.elementFromPoint(v.clientX,v.clientY);b.style.pointerEvents='';b.style.transform='';const w=t&&t.closest('[data-w]');if(w&&!w.disabled)buang(+w.dataset.w)};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}};gb()}

// ---------- jejak misterius ----------
function kJejak(selesai){const K=acak(Object.keys(JEJAK).filter(k=>JJK[k])).slice(0,4);let r=0,tot=0;
 const ronde=()=>{const k=K[r],s=SW[k];panggung(s.z,{k:'jjk'});tanya(`Jejak kaki siapa ini? (${r+1} dari ${K.length})`);
  const tp=Array.from({length:7},(_,i)=>[90+i*118,470+(i%2?34:-34)-i*6]);
  $('#st').innerHTML=`<svg viewBox="0 200 1000 400" class="jj" preserveAspectRatio="xMidYMax meet"><path d="M-40 520Q500 400 1040 470" fill="none" stroke="#e8cf9c" stroke-width="170" stroke-linecap="round" opacity=".93"/>${tp.map(([x,y],i)=>`<g class="tpk" style="animation-delay:${i*.16}s"><g transform="translate(${x} ${y}) rotate(${k==='kepiting'?0:83}) scale(1.250) translate(-30 -30)">${JEJAK[k]}</g></g>`).join('')}</svg>`;
  const ln=acak(Object.keys(JJK).filter(x=>x!==k&&!(k==='ayam'&&x==='bangau')&&!(k==='bangau'&&x==='ayam'))).slice(0,3);
  pilihan(acak([k,...ln]).map(x=>({h:satwa(x)+`<b>${SW[x].n}</b>`,ok:x===k})),{k:'gb',salahnya:`Belum tepat. Petunjuk: ${JJK[k][0]}`,ya:x=>{tot+=x;$('#st').insertAdjacentHTML('beforeend',`<div class="lwt">${satwa(k)}</div>`);pesan(`<b>${pick(PUJI)}</b> ${JJK[k][0]}`,'ya');lanjut(()=>{r++;r<K.length?ronde():selesai(tot)})}})};ronde()}
