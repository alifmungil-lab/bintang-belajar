// Lab Seru: 20 eksperimen tambahan (paket 2)
window.EXP2=function(H){
const {$,shuffle,clamp,sfx,beep,noise,toast,confetti,mkcv,ptr,ctl,loop,later,rrect,cloud,speak}=H;
const seg=(id,opts,on)=>`<div class="row center" id="${id}">${opts.map(([k,n],i)=>`<button class="big sm white" data-v="${k}" style="border:4px solid ${i===on?'#23304a':'transparent'}">${n}</button>`).join('')}</div>`;
function segOn(id,f){const g=$('#'+id);g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||b.disabled)return;g.querySelectorAll('[data-v]').forEach(q=>q.style.borderColor=q===b?'#23304a':'transparent');sfx('tap');f(b.dataset.v)}}
const mixHex=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};

// ---------- 1. Campur warna ----------
function labCampur(el,api){
  let c={m:0,k:0,b:0,p:0};
  el.innerHTML=`<div class="row center" style="gap:24px"><div id="bowl" style="width:200px;height:200px;border-radius:50%;background:#fff;border:12px solid #e3e3e3;box-shadow:inset 0 -14px 0 rgba(0,0,0,.08);transition:background .4s"></div><div style="min-width:220px"><h3 id="cname" style="font-size:28px;margin:0">Mangkuk kosong</h3><p id="cmix" class="hint"></p></div></div>
  <div class="row center">${[['m','#e53935','Merah'],['k','#fdd835','Kuning'],['b','#1e63d6','Biru'],['p','#ffffff','Putih']].map(([k,col,n])=>`<button class="big white" data-k="${k}"><span style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${col};border:2px solid #999;vertical-align:middle"></span> ${n}</button>`).join('')}</div>
  <div class="row center"><button class="big white" id="clr">🧽 Cuci mangkuk</button></div><p class="hint" id="info">Ketuk cat untuk meneteskannya ke mangkuk. Merah, kuning, dan biru adalah warna primer.</p>`;
  const C=[[1,1,1],[1,0,0],[1,1,0],[.163,.373,.6],[1,.5,0],[.5,0,.5],[0,.66,.2],[.2,.094,0]];
  function ryb(r,y,b){const out=[0,0,0];for(let i=0;i<3;i++){const w=(c,rr,yy,bb)=>c[i]*(rr?r:1-r)*(yy?y:1-y)*(bb?b:1-b);
    out[i]=w(C[0],0,0,0)+w(C[1],1,0,0)+w(C[2],0,1,0)+w(C[3],0,0,1)+w(C[4],1,1,0)+w(C[5],1,0,1)+w(C[6],0,1,1)+w(C[7],1,1,1)}return out}
  function upd(){const t=c.m+c.k+c.b,all=t+c.p;if(!all){$('#bowl').style.background='#fff';$('#cname').textContent='Mangkuk kosong';$('#cmix').textContent='';return}
    let rgb=[1,1,1];if(t){const mx=Math.max(c.m,c.k,c.b);rgb=ryb(c.m/mx,c.k/mx,c.b/mx)}
    const wf=c.p/all*(t?1:0)+(t?0:1);rgb=rgb.map(v=>v+(1-v)*wf*.85);
    $('#bowl').style.background=`rgb(${rgb.map(v=>v*255|0).join(',')})`;
    const has=['m','k','b'].filter(k=>c[k]);let nm;const NM={m:'Merah',k:'Kuning',b:'Biru'};
    if(!has.length)nm='Putih';else if(has.length===1)nm=NM[has[0]];else if(has.length===3)nm='Cokelat';
    else{const [a,b2]=has,ra=c[a]/(c[a]+c[b2]);const key=has.join('');nm={mk:'Oranye',kb:'Hijau',mb:'Ungu'}[key];
      if(ra>.72)nm+=' ke'+NM[a].toLowerCase()+'an';else if(ra<.28)nm+=' ke'+NM[b2].toLowerCase()+'an';
      else{api.done({mk:0,kb:1,mb:2}[key])}}
    if(c.p&&has.length)nm+=' muda';if(nm==='Merah muda')nm='Merah muda (pink)';
    $('#cname').textContent=nm;$('#cmix').textContent=['m','k','b','p'].filter(k=>c[k]).map(k=>({m:'merah',k:'kuning',b:'biru',p:'putih'})[k]+' '+c[k]).join(' + ')+' tetes';
    if(has.length===2&&!/ke/.test(nm))api.rec(`${$('#cmix').textContent} → ${nm}`);if(has.length===3)$('#info').textContent='Ketiga warna primer dicampur menjadi cokelat!';}
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(c.m+c.k+c.b+c.p>=24)return toast('Mangkuk sudah penuh! Cuci dulu.');c[b.dataset.k]++;sfx('plop');upd()});
  $('#clr').onclick=()=>{c={m:0,k:0,b:0,p:0};sfx('splash');upd()};
}

// ---------- 2. Teater bayangan ----------
function labBayangan(el,api){
  const SH={kelinci:[['e',0,.25,.45,.38],['e',0,-.35,.3,.26],['e',-.13,-.85,.08,.3],['e',.13,-.85,.08,.3],['e',.42,.35,.12,.12]],
    burung:[['e',0,0,.5,.22],['e',.45,-.18,.18,.16],['t',.62,-.2,.85,-.12,.6,-.08],['t',-.15,-.05,.15,-.05,-.1,-.8],['t',-.45,0,-.85,-.25,-.8,.15]],
    rumah:[['r',-.45,-.05,.9,.65],['t',-.6,-.05,0,-.7,.6,-.05]]};
  let ox=300,shape='kelinci',mat='kayu',mats={kayu:1};
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div>${seg('shp',[['kelinci','🐰 Kelinci'],['burung','🐦 Burung'],['rumah','🏠 Rumah']],0)}${seg('mat',[['kayu','🪵 Kardus'],['kertas','📜 Kertas minyak'],['kaca','🪟 Kaca bening']],0)}<p class="hint" id="info">Geser benda mendekat atau menjauh dari senter.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,420),LX=70,LY=210,WX=860,AL={kayu:.88,kertas:.35,kaca:.07};
  ctl($('#ct'),{lab:'↔️ Jarak benda dari senter',min:130,max:780,val:ox,fmt:v=>Math.round((v-LX)/20)+' cm',on:v=>ox=v});
  segOn('shp',v=>shape=v);segOn('mat',v=>{mat=v;mats[v]=1;if(Object.keys(mats).length>=3)api.done(2)});
  function draw(cx,cy,s,col){x.fillStyle=col;SH[shape].forEach(p=>{x.beginPath();if(p[0]==='e')x.ellipse(cx+p[1]*s,cy+p[2]*s,p[3]*s,p[4]*s,0,0,7);else if(p[0]==='r')x.rect(cx+p[1]*s,cy+p[2]*s,p[3]*s,p[4]*s);else{x.moveTo(cx+p[1]*s,cy+p[2]*s);x.lineTo(cx+p[3]*s,cy+p[4]*s);x.lineTo(cx+p[5]*s,cy+p[6]*s)}x.fill()})}
  let lastMsg='';
  loop(()=>{const k=(WX-LX)/(ox-LX),S=50;
    x.fillStyle='#1d1838';x.fillRect(0,0,W,H);x.fillStyle='#f4f0e6';x.fillRect(WX,0,W-WX,H);
    const gr=x.createLinearGradient(LX,0,WX,0);gr.addColorStop(0,'rgba(255,240,170,.55)');gr.addColorStop(1,'rgba(255,240,170,.15)');x.fillStyle=gr;x.beginPath();x.moveTo(LX,LY);x.lineTo(WX,LY-200);x.lineTo(WX,LY+200);x.fill();
    x.fillStyle='rgba(255,248,215,.9)';x.fillRect(WX-4,0,8,H);
    x.save();x.beginPath();x.rect(WX-4,0,8,H);x.clip();x.restore();
    // bayangan di dinding (digambar menipis di tembok)
    x.save();x.beginPath();x.rect(WX-6,0,W,H);x.clip();x.translate(WX,LY);x.scale(.08,1);draw(0,0,S*k,`rgba(20,15,40,${AL[mat]})`);x.restore();
    // proyeksi bayangan di panel kanan (layar dinding dilihat dari depan)
    x.fillStyle='rgba(255,252,240,.97)';rrect(x,560,20,280,250,16);x.fill();x.fillStyle='#8a7f6a';x.font='bold 14px sans-serif';x.textAlign='center';x.fillText('Dinding (dilihat dari depan)',700,262);
    x.save();rrect(x,560,20,280,230,16);x.clip();draw(700,140,S*k*.55,`rgba(20,15,40,${AL[mat]})`);x.restore();
    // senter
    x.fillStyle='#ffc93c';x.beginPath();x.moveTo(LX,LY-16);x.lineTo(LX-40,LY-24);x.lineTo(LX-40,LY+24);x.lineTo(LX,LY+16);x.fill();x.fillStyle='#fff7c2';x.beginPath();x.arc(LX,LY,14,0,7);x.fill();
    // benda
    const col=mat==='kayu'?'#c98b4f':mat==='kertas'?'rgba(255,240,200,.75)':'rgba(200,235,255,.35)';draw(ox,LY,S,col);x.strokeStyle='rgba(255,255,255,.3)';
    x.fillStyle='#fff';x.font='bold 16px sans-serif';x.fillText(`Bayangan ${k.toFixed(1)}× lebih besar`,300,400);
    const m=k>=3.5?'big':k<=1.25?'small':'';if(m&&m!==lastMsg){lastMsg=m;if(m==='big'){api.done(0);$('#info').innerHTML='👻 Bayangan <b>raksasa</b>! Benda dekat senter menghalangi banyak cahaya.'}else{api.done(1);$('#info').innerHTML='🐜 Bayangan <b>kecil</b>, hampir sama dengan bendanya, karena benda dekat dinding.'}api.rec(`Jarak ${Math.round((ox-LX)/20)} cm → bayangan ${k.toFixed(1)}× (${mat})`)}else if(!m)lastMsg='';
  });
}

// ---------- 3. Ramuan kubis ungu ----------
function labKubis(el,api){
  const L=[['🍋','Air jeruk lemon',2,'#ff4fa3'],['🍶','Cuka',3,'#e8326a'],['🥤','Minuman soda',4,'#d466c0'],['🥛','Susu',6.5,'#8b5fc4'],['💧','Air biasa',7,'#7b4bb7'],['🪥','Pasta gigi',9,'#3f8fd8'],['🧂','Soda kue',9,'#3a8bd6'],['🧴','Sabun cuci',10,'#1fb59a']];
  let tubes=Array(6).fill(null),tested={};
  el.innerHTML=`<div class="glasses" style="padding:24px 12px 12px">${tubes.map((_,i)=>`<div class="gl"><div class="glass" style="height:170px;border-radius:0 0 40px 40px;cursor:default"><div class="w" id="tb${i}" style="height:65%;background:#7b4bb7;transition:background 1.2s"></div></div><b id="tl${i}">ungu</b></div>`).join('')}</div>
  <div style="height:22px;border-radius:11px;background:linear-gradient(90deg,#e8326a,#ff4fa3,#7b4bb7,#3a8bd6,#1fb59a,#d8c52a);margin:6px 0"></div><div class="row" style="justify-content:space-between;font-weight:800;font-size:15px"><span>⬅️ ASAM</span><span>NETRAL</span><span>BASA ➡️</span></div>
  <p class="hint">Ketuk bahan untuk dituang ke tabung berikutnya yang berisi air kubis ungu:</p>
  <div class="tray" id="tray">${L.map((t,i)=>`<button class="itm" data-i="${i}">${t[0]}<small>${t[1]}</small></button>`).join('')}</div>
  <div class="row center"><button class="big white" id="wash">🧽 Isi ulang air kubis</button></div><p class="hint" id="info">Air kubis ungu adalah "ramuan detektif" yang bisa berubah warna!</p>`;
  $('#tray').onclick=e=>{const b=e.target.closest('.itm');if(!b)return;const i=+b.dataset.i,t=L[i];const k=tubes.indexOf(null);if(k<0){toast('Semua tabung terisi. Isi ulang dulu!');return}
    tubes[k]=i;sfx('fizz');$('#tb'+k).style.background=t[3];const kind=t[2]<6?'ASAM':t[2]>7.5?'BASA':'netral';$('#tl'+k).textContent=t[0];
    later(()=>{$('#info').innerHTML=`${t[0]} ${t[1]} membuat air kubis menjadi <b style="color:${t[3]}">${t[2]<4?'merah muda':t[2]<6?'ungu kemerahan':t[2]<7.5?'tetap ungu':t[2]<9.5?'biru':'hijau kebiruan'}</b>. Artinya bahan ini <b>${kind}</b>.`},600);
    if(!tested[i]){tested[i]=1;api.rec(`${t[1]} → ${kind}`)}if(t[2]<=4)api.done(0);if(t[2]>=9)api.done(1);if(Object.keys(tested).length>=6)api.done(2)};
  $('#wash').onclick=()=>{tubes=Array(6).fill(null);for(let i=0;i<6;i++){$('#tb'+i).style.background='#7b4bb7';$('#tl'+i).textContent='ungu'}sfx('splash')};
}

// ---------- 4. Balon listrik statis ----------
function labStatis(el,api){
  el.innerHTML=`<div id="cw"></div><div class="row center"><button class="big blue" id="rub">💇 Gosok balon ke rambut</button><button class="big white" id="tap">🚰 Nyalakan keran</button><button class="big white" id="rs">🔄 Ulang</button></div><p class="hint" id="info">Gosok balon ke rambut, lalu seret balon ke dekat sobekan kertas atau aliran air.</p>`;
  const {c,x,W,H}=mkcv($('#cw'),900,450);
  let B={x:200,y:200},q=0,bits=[],tap=false,stuckN=0,drag=false,bend=0;
  const mk=()=>{bits=[];for(let i=0;i<26;i++)bits.push({x:320+Math.random()*300,y:418+Math.random()*12,r:Math.random()*6,s:0,ox:0,oy:0,c:['#ff5a5f','#2b7de9','#ffc93c','#1fa95b','#fff'][i%5]})};mk();
  const rub=()=>{q=Math.min(10,q+2);sfx('zap');noise(.25,.12,4000,'highpass');if(q>=8)api.done(0)};
  $('#rub').onclick=rub;$('#tap').onclick=()=>{tap=!tap;$('#tap').textContent=tap?'🚰 Matikan keran':'🚰 Nyalakan keran';sfx('splash')};
  $('#rs').onclick=()=>{q=0;mk();stuckN=0};
  c.addEventListener('pointerdown',e=>{const p=ptr(c,e,W);if(Math.hypot(p.x-B.x,p.y-B.y)<70){drag=true;c.setPointerCapture(e.pointerId)}});
  c.addEventListener('pointermove',e=>{if(!drag)return;const p=ptr(c,e,W);B.x=clamp(p.x,60,W-60);B.y=clamp(p.y,70,380)});
  c.addEventListener('pointerup',()=>drag=false);
  let rubAcc=0;
  loop(dt=>{
    if(Math.hypot(B.x-90,B.y-110)<80&&drag){rubAcc+=dt;if(rubAcc>.35){rubAcc=0;rub()}}
    q=Math.max(0,q-dt*.06);
    bits.forEach(b=>{if(b.s===2){b.x=B.x+b.ox;b.y=B.y+b.oy;if(q<1.2){b.s=3}}else if(b.s===1){const dx=B.x-b.x,dy=B.y+40-b.y,d=Math.hypot(dx,dy);if(d<52){b.s=2;b.ox=b.x-B.x;b.oy=b.y-B.y;stuckN++;sfx('tap');if(stuckN>=10){api.done(1);$('#info').innerHTML='📄 Kertas-kertas <b>melompat</b> dan menempel di balon!'}}else{b.x+=dx/d*260*dt;b.y+=dy/d*260*dt}}
      else if(b.s===3){b.y+=200*dt;if(b.y>=420){b.y=420+Math.random()*10;b.s=0;stuckN--}}
      else if(q>1&&Math.hypot(B.x-b.x,B.y+40-b.y)<40+q*14)b.s=1});
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fde9ff');g.addColorStop(1,'#fff7e6');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#c98b4f';x.fillRect(280,430,380,20);x.fillStyle='#8a5a2b';x.font='bold 14px sans-serif';x.textAlign='center';x.fillText('sobekan kertas',470,447);
    // kepala
    x.fillStyle='#ffd7b0';x.beginPath();x.arc(90,130,46,0,7);x.fill();x.fillStyle='#3b2412';x.beginPath();x.arc(90,108,50,Math.PI,0);x.fill();
    for(let i=0;i<9;i++){x.strokeStyle='#3b2412';x.lineWidth=3;x.beginPath();x.moveTo(50+i*10,96);x.lineTo(46+i*10+(q>4?(Math.random()-.5)*8:0),70-(q>4?q*2:0));x.stroke()}
    x.fillStyle='#23304a';x.beginPath();x.arc(75,135,4,0,7);x.arc(105,135,4,0,7);x.fill();x.fillStyle='#fff';x.fillText('rambut',90,192);
    // keran & air
    x.fillStyle='#9aa4b1';x.fillRect(780,30,90,22);x.fillRect(800,52,26,20);
    if(tap){const d=Math.hypot(B.x-813,B.y-250);bend=q>1.5&&d<260?clamp(q*900/(d+40),0,90)*(B.x<813?-1:1):0;
      x.strokeStyle='rgba(60,140,230,.75)';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(813,72);for(let y=72;y<=440;y+=8){const t=Math.exp(-((y-B.y)**2)/9000);x.lineTo(813+bend*t*((y-72)/200>1?1:(y-72)/200),y)}x.stroke();
      if(Math.abs(bend)>30){api.done(2);$('#info').innerHTML='💧 Aliran air <b>membelok</b> ke arah balon!'}}
    bits.forEach(b=>{x.fillStyle=b.c;x.fillRect(b.x-4,b.y-3,8,6)});
    // balon
    x.strokeStyle='#888';x.lineWidth=1.5;x.beginPath();x.moveTo(B.x,B.y+62);x.quadraticCurveTo(B.x+12,B.y+100,B.x,B.y+140);x.stroke();
    x.fillStyle='#ff5a5f';x.beginPath();x.ellipse(B.x,B.y,48,60,0,0,7);x.fill();x.beginPath();x.moveTo(B.x-6,B.y+66);x.lineTo(B.x+6,B.y+66);x.lineTo(B.x,B.y+58);x.fill();
    x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(B.x-16,B.y-22,10,16,-.4,0,7);x.fill();
    x.fillStyle='#fff';x.font='bold 18px sans-serif';for(let i=0;i<Math.round(q);i++){const a=i*2.4;x.fillText('−',B.x+Math.cos(a)*28,B.y+Math.sin(a)*34+6)}
    x.fillStyle='#23304a';x.font='bold 15px sans-serif';x.fillText('Muatan listrik: '+'⚡'.repeat(Math.round(q/2)),B.x,B.y-72);
  });
}

// ---------- 5. Pesawat kertas ----------
function labPesawat(el,api){
  let wing='sedang',clip=1,pw=6,fl=null,best=0,trails=[];
  el.innerHTML=`<div id="cw"></div><h3>✂️ Sayap</h3>${seg('wg',[['lebar','Lebar'],['sedang','Sedang'],['sempit','Sempit']],1)}<h3>📎 Klip di hidung</h3>${seg('cl',[['0','Tanpa klip'],['1','1 klip'],['2','2 klip']],1)}<div class="ctls" id="ct"></div><div class="row center"><button class="big" id="go">✈️ Terbangkan!</button></div><p class="hint" id="info">Rancang pesawatmu, lalu terbangkan sejauh mungkin!</p>`;
  const {x,W,H}=mkcv($('#cw'),900,400),GY=370,PM=47,X0=50;
  segOn('wg',v=>wing=v);segOn('cl',v=>clip=+v);ctl($('#ct'),{lab:'💪 Tenaga lemparan',min:3,max:10,val:pw,on:v=>pw=v});
  $('#go').onclick=()=>{if(fl)return;const wf={lebar:1,sedang:1.1,sempit:.8}[wing],nf=[.55,1,.72][clip];const D=pw*1.6*wf*nf;fl={t:0,D,dur:1.2+D*.16,pts:[],wing,clip};sfx('whoosh')};
  function pos(f,s){const A=[55,8,3][f.clip],e=f.clip===2?1.05:1.6;return [X0+s*f.D*PM,150+(GY-10-150)*Math.pow(s,e)-A*Math.sin(s*Math.PI*3)*(1-s)]}
  loop(dt=>{
    if(fl){fl.t+=dt;const s=Math.min(1,fl.t/fl.dur);fl.pts.push(pos(fl,s));if(s>=1){const D=fl.D;best=Math.max(best,D);trails.unshift(fl.pts);trails=trails.slice(0,3);
      const why=fl.clip===0?'Tanpa klip, hidungnya terlalu ringan sehingga pesawat menukik naik-turun.':fl.clip===2?'Dua klip terlalu berat, pesawat cepat menukik.':fl.wing==='sempit'?'Sayap sempit menghasilkan gaya angkat lebih kecil.':'Rancangan yang seimbang!';
      $('#info').innerHTML=`Pesawat terbang <b>${D.toFixed(1)} meter</b>. ${why}`;api.rec(`Sayap ${fl.wing}, ${fl.clip} klip, tenaga ${pw} → ${D.toFixed(1)} m`);api.done(0);if(D>=10)api.done(1);if(D>=15){api.done(2);sfx('win')}else sfx('plop');fl=null}}
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#eef9ff');x.fillStyle=g;x.fillRect(0,0,W,H);cloud(x,600,70,.7,'#fff');
    x.fillStyle='#d8c09a';x.fillRect(0,GY,W,H-GY);x.fillStyle='#6b5a3c';x.font='bold 13px sans-serif';x.textAlign='center';for(let m=0;m*PM+X0<W;m+=2){x.fillRect(X0+m*PM-1,GY,2,8);x.fillText(m+' m',X0+m*PM,GY+24)}
    [10,15].forEach(m=>{const px=X0+m*PM;x.fillStyle='rgba(255,90,95,.8)';x.fillRect(px-1,GY-60,3,60);x.fillText('⭐'+m+' m',px,GY-66)});
    trails.forEach((p,j)=>{x.fillStyle=`rgba(255,255,255,${.8-j*.25})`;p.forEach((q,i)=>{if(i%3===0){x.beginPath();x.arc(q[0],q[1],2.5,0,7);x.fill()}})});
    x.fillStyle='#ffd7b0';x.beginPath();x.arc(X0-20,150,0,0,7);x.fill();
    const P=fl?fl.pts[fl.pts.length-1]:[X0,150],Q=fl&&fl.pts.length>2?fl.pts[fl.pts.length-3]:[P[0]-5,P[1]],a=Math.atan2(P[1]-Q[1],P[0]-Q[0]);
    const ws={lebar:1.3,sedang:1,sempit:.65}[wing];x.save();x.translate(P[0],P[1]);x.rotate(a);x.fillStyle='#fff';x.strokeStyle='#5a6b80';x.lineWidth=2;
    x.beginPath();x.moveTo(28,0);x.lineTo(-22,-16*ws);x.lineTo(-14,0);x.lineTo(-22,16*ws);x.closePath();x.fill();x.stroke();
    for(let i=0;i<clip;i++){x.fillStyle='#9aa4b1';x.fillRect(16-i*7,-3,5,6)}x.restore();
    if(best)x.fillStyle='#c45f00',x.textAlign='left',x.fillText('🏆 Rekor '+best.toFixed(1)+' m',16,24);
  });
}

// ---------- 6. Parasut telur ----------
function labParasut(el,api){
  let size='sedang',fl=1,drop=null,res=null;
  el.innerHTML=`<div id="cw"></div><h3>🪂 Ukuran parasut</h3>${seg('sz',[['tanpa','Tanpa'],['kecil','Kecil'],['sedang','Sedang'],['besar','Besar']],2)}${seg('fl',[['1','Lantai 1'],['2','Lantai 2'],['3','Lantai 3']],0)}<div class="row center"><button class="big" id="go">🥚 Jatuhkan!</button></div><p class="hint" id="info">Bisakah kamu membuat telur mendarat tanpa pecah?</p>`;
  const {x,W,H}=mkcv($('#cw'),900,480),GY=450,TOP=40,PPM=(GY-TOP)/9.5,VT={tanpa:30,kecil:6,sedang:4,besar:2.6},AR={tanpa:0,kecil:28,sedang:44,besar:64};
  segOn('sz',v=>{if(!drop)size=v});segOn('fl',v=>{if(!drop)fl=+v});
  $('#go').onclick=()=>{if(drop)return;drop={h:fl*3,v:0,t:0,size,fl};res=null;sfx('whoosh')};
  loop(dt=>{
    if(drop){const k=9.8/(VT[drop.size]**2);drop.v+=(9.8-k*drop.v*drop.v)*dt;drop.h-=drop.v*dt;drop.t+=dt;
      if(drop.h<=0){const ok=drop.v<4.2;res={ok,x:0};const v=drop.v.toFixed(1),t=drop.t.toFixed(1);
        $('#info').innerHTML=ok?`🥚✨ Telur <b>selamat</b>! Mendarat dengan kecepatan ${v} m/detik setelah ${t} detik.`:`💥 Telur <b>pecah</b>! Kecepatan mendarat ${v} m/detik terlalu cepat.`;
        api.rec(`Parasut ${drop.size}, lantai ${drop.fl} → ${ok?'selamat':'pecah'} (${t} detik)`);sfx(ok?'ok':'splash');api.done(0);if(ok)api.done(1);if(ok&&drop.fl===3&&drop.t>3){api.done(2);sfx('win')}drop=null}}
    x.fillStyle='#cfeaff';x.fillRect(0,0,W,H);cloud(x,700,80,.7,'#fff');x.fillStyle='#7bc96f';x.fillRect(0,GY,W,H-GY);
    // gedung
    x.fillStyle='#e8a86b';x.fillRect(80,TOP,220,GY-TOP);for(let f=0;f<3;f++){const y=GY-(f+1)*3*PPM;x.fillStyle='#c97a3d';x.fillRect(80,y,220,6);x.fillStyle='#8fd3ff';x.fillRect(110,y+20,50,50);x.fillRect(220,y+20,50,50);x.fillStyle='#23304a';x.font='bold 15px sans-serif';x.textAlign='left';x.fillText('Lantai '+(f+1),310,y+18)}
    const ex=480,ey=drop?GY-drop.h*PPM:res?GY:GY-fl*3*PPM;
    if(!drop&&!res){x.fillStyle='#ffd7b0';x.beginPath();x.arc(320,ey-20,14,0,7);x.fill()}
    const sz=drop?drop.size:size,ar=AR[sz];
    if(ar&&!(res&&!drop)){x.strokeStyle='#666';x.lineWidth=1.2;x.beginPath();x.moveTo(ex-ar,ey-60);x.lineTo(ex-6,ey-12);x.moveTo(ex+ar,ey-60);x.lineTo(ex+6,ey-12);x.stroke();x.fillStyle='#ff5a5f';x.beginPath();x.ellipse(ex,ey-60,ar,ar*.45,0,Math.PI,0);x.fill();x.fillStyle='#ffc93c';x.beginPath();x.ellipse(ex,ey-60,ar*.4,ar*.45,0,Math.PI,0);x.fill()}
    if(res&&!res.ok){x.fillStyle='#ffd84a';x.beginPath();x.ellipse(ex,GY-4,38,8,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(ex,GY-4,22,5,0,0,7);x.fill();x.fillStyle='#f3e6c8';x.beginPath();x.moveTo(ex-30,GY-4);x.lineTo(ex-18,GY-18);x.lineTo(ex-10,GY-4);x.moveTo(ex+12,GY-4);x.lineTo(ex+22,GY-16);x.lineTo(ex+32,GY-4);x.fill()}
    else{x.fillStyle='#f3e6c8';x.strokeStyle='#cbb894';x.lineWidth=2;x.beginPath();x.ellipse(ex,ey-12,10,13,0,0,7);x.fill();x.stroke();if(res&&res.ok){x.font='22px sans-serif';x.fillText('😊',ex+18,ey-8)}}
  });
}

// ---------- 7. Jungkat-jungkit ----------
function labJungkat(el,api){
  const AN=[['🐭',1],['🐱',2],['🐶',3],['🐷',4]];let sel=0,slots={},ang=0;
  el.innerHTML=`<div id="cw"></div><p class="hint">Pilih hewan, lalu ketuk tempat duduk di papan. Ketuk hewan di papan untuk menurunkannya.</p><div class="row center" id="an">${AN.map(([e,w],i)=>`<button class="big white" data-i="${i}" style="border:4px solid ${i?'transparent':'#23304a'};font-size:26px">${e} <small style="font-size:16px">${w} kg</small></button>`).join('')}</div><div class="row center"><button class="big white" id="clr">🔄 Kosongkan</button></div><p class="hint" id="info">Bisakah kamu membuat papan seimbang?</p>`;
  const {c,x,W,H}=mkcv($('#cw'),900,380),PX=450,PY=300,SP=90;
  $('#an').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sel=+b.dataset.i;$('#an').querySelectorAll('button').forEach(q=>q.style.borderColor=q===b?'#23304a':'transparent');sfx('tap')};
  $('#clr').onclick=()=>{slots={};check()};
  function torque(){let t=0;for(const k in slots)t+=k*AN[slots[k]][1];return t}
  function check(){const t=torque(),ks=Object.keys(slots).map(Number);const L=ks.filter(k=>k<0),R=ks.filter(k=>k>0);
    if(!L.length||!R.length){$('#info').textContent=ks.length?'Tambahkan hewan di sisi yang lain.':'Bisakah kamu membuat papan seimbang?';return}
    if(t===0){const wl=L.reduce((s,k)=>s+AN[slots[k]][1],0),wr=R.reduce((s,k)=>s+AN[slots[k]][1],0);sfx('ok');
      $('#info').innerHTML=`⚖️ <b>Seimbang!</b> Kiri ${wl} kg, kanan ${wr} kg.${wl!==wr?' Yang ringan duduk lebih jauh dari tengah!':''}`;
      api.rec(ks.sort((a,b)=>a-b).map(k=>`${AN[slots[k]][0]}(${k<0?'kiri':'kanan'} ${Math.abs(k)})`).join(' + ')+' → seimbang');
      api.done(0);if(wl!==wr)api.done(1);if(ks.length>=3)api.done(2)}
    else $('#info').innerHTML=`Papan miring ke <b>${t>0?'kanan':'kiri'}</b>. Coba geser hewan lebih jauh atau lebih dekat ke tengah.`}
  c.addEventListener('pointerdown',e=>{const p=ptr(c,e,W),a=ang*Math.PI/180;const dx=(p.x-PX)*Math.cos(a)+(p.y-PY)*Math.sin(a);let k=Math.round(dx/SP);if(!k||Math.abs(k)>4)return;
    if(slots[k]!=null)delete slots[k];else slots[k]=sel;sfx('clack');check()});
  loop(dt=>{const t=clamp(torque()*2.2,-14,14);ang+=(t-ang)*Math.min(1,dt*4);const a=ang*Math.PI/180;
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c9f0ff');g.addColorStop(1,'#f2fff0');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#8fd07a';x.fillRect(0,350,W,30);
    x.fillStyle='#7a5c99';x.beginPath();x.moveTo(PX,PY);x.lineTo(PX-40,350);x.lineTo(PX+40,350);x.fill();
    x.save();x.translate(PX,PY);x.rotate(a);x.fillStyle='#c98b4f';rrect(x,-400,-14,800,16,6);x.fill();
    x.textAlign='center';for(let k=-4;k<=4;k++){if(!k)continue;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(k*SP,-6,5,0,7);x.fill();x.fillStyle='#5a4128';x.font='bold 13px sans-serif';x.fillText(Math.abs(k),k*SP,14);
      if(slots[k]!=null){x.font='46px sans-serif';x.fillText(AN[slots[k]][0],k*SP,-20)}}
    x.restore();x.fillStyle='#23304a';x.font='bold 15px sans-serif';x.textAlign='center';x.fillText('titik tumpu',PX,372)});
}

// ---------- 8. Telepon kaleng ----------
function labTelepon(el,api){
  let mat='benang',taut=true,len=6,pulses=[];
  el.innerHTML=`<div id="cw"></div><h3>🧵 Bahan tali</h3>${seg('mt',[['benang','Benang wol'],['senar','Senar pancing'],['kawat','Kawat tipis']],0)}${seg('tt',[['1','Tali kencang'],['0','Tali kendur']],0)}<div class="ctls" id="ct"></div><div class="row center"><button class="big" id="go">📣 Bicara!</button></div><div class="box yellow"><b>Kejelasan suara:</b><div style="height:20px;background:#fff;border-radius:10px;overflow:hidden;margin-top:4px"><i id="bar" style="display:block;height:100%;width:0;background:#1fa95b;transition:width .5s"></i></div></div><p class="hint" id="info">Kirim pesan lewat telepon kaleng!</p>`;
  const {x,W,H}=mkcv($('#cw'),900,300);
  segOn('mt',v=>mat=v);segOn('tt',v=>taut=v==='1');ctl($('#ct'),{lab:'📏 Panjang tali',min:2,max:20,val:len,fmt:v=>v+' m',on:v=>len=v});
  const clar=()=>taut?{benang:.7,senar:.85,kawat:1}[mat]*(1-(len-2)/30):.04;
  $('#go').onclick=()=>{const q=clar();pulses.push({t:0,q});beep(300,0,.15,'triangle',.08);
    later(()=>{$('#bar').style.width=q*100+'%';$('#bar').style.background=q>.8?'#1fa95b':q>.5?'#ffc93c':'#ff5a5f';
      if('speechSynthesis' in window&&q>.1){const u=new SpeechSynthesisUtterance('Halo! Ini pesan rahasia dari laboratorium.');u.lang='id-ID';u.volume=q;u.rate=1;speechSynthesis.cancel();speechSynthesis.speak(u)}
      $('#info').innerHTML=q<.1?'🤫 <b>Tidak terdengar!</b> Tali yang kendur tidak bisa meneruskan getaran.':q>.85?'🔊 <b>Sangat jelas!</b>':q>.6?'Suaranya cukup jelas.':'Suaranya pelan dan kurang jelas.';
      api.rec(`Tali ${mat}, ${taut?'kencang':'kendur'}, ${len} m → kejelasan ${Math.round(q*100)}%`);api.done(0);if(!taut)api.done(1);if(q>=.85)api.done(2)},1100)};
  loop((dt,now)=>{x.fillStyle='#fff6e0';x.fillRect(0,0,W,H);x.fillStyle='#e8d6a8';x.fillRect(0,250,W,50);
    const A=[140,150],B=[760,150];x.font='70px sans-serif';x.textAlign='center';x.fillText('🧒',70,180);x.fillText('👧',830,180);
    x.fillStyle='#b8c2cc';x.fillRect(A[0]-10,A[1]-22,24,44);x.fillRect(B[0]-14,B[1]-22,24,44);
    const sag=taut?0:70;x.strokeStyle=mat==='kawat'?'#7d8894':mat==='senar'?'#9ad0f5':'#d9534f';x.lineWidth=mat==='benang'?4:2.5;
    x.beginPath();x.moveTo(A[0]+14,A[1]);x.quadraticCurveTo(450,A[1]+sag*2,B[0]-14,B[1]);x.stroke();
    pulses=pulses.filter(p=>{p.t+=dt;const s=p.t/1.1;if(s>1)return false;const px=A[0]+14+(B[0]-A[0]-28)*s,py=A[1]+sag*2*2*s*(1-s);const a=taut?p.q:Math.max(0,.6-s*2);
      for(let k=0;k<3;k++){x.strokeStyle=`rgba(43,125,233,${a*(1-k*.3)})`;x.lineWidth=3;x.beginPath();x.arc(px,py,8+k*7,0,7);x.stroke()}return true});
    x.fillStyle='#6b5a3c';x.font='bold 15px sans-serif';x.fillText(len+' meter',450,240)});
}

// ---------- 9. Lomba es mencair ----------
function labEs(el,api){
  const TP=['Tidak ada','Garam','Gula','Pasir'],RT=[1,2.4,1.5,1.2];let tops=[0,1,2,3],sun=false,run=null;
  el.innerHTML=`<div class="pots" style="grid-template-columns:repeat(4,minmax(0,1fr))" id="pl"></div>${seg('loc',[['0','🏠 Dalam rumah'],['1','☀️ Di bawah matahari']],0)}<div class="row center"><div class="pill" style="font-size:20px">⏱️ <span id="tm">0</span> menit</div><button class="big" id="go">🏁 Mulai lomba!</button></div><p class="hint" id="info">Pilih taburan untuk setiap es batu. Mana yang paling cepat mencair?</p>`;
  segOn('loc',v=>{if(!run||run.fin)sun=v==='1'});
  function draw(){$('#pl').innerHTML=tops.map((t,i)=>{const s=run?run.s[i]:1;return `<div class="pot"><b>Es ${i+1}</b><div style="height:130px;display:grid;place-items:center;position:relative">
    <div style="position:absolute;bottom:10px;width:${40+(1-s)*80}%;height:${8+(1-s)*16}px;border-radius:50%;background:rgba(80,170,240,.45)"></div>
    <div style="width:${70*s}px;height:${70*s}px;border-radius:${10+(1-s)*20}px;background:linear-gradient(135deg,#eaf8ff,#a9dcf7);box-shadow:inset -6px -6px 0 rgba(255,255,255,.6);position:relative;z-index:1;opacity:${s>0?1:0}">${t?`<span style="font-size:${14*s+4}px">${['','🧂','🍬','🏖️'][t]}</span>`:''}</div></div>
    <button class="big sm white" data-i="${i}" ${run?'disabled':''}>${TP[t]}</button><p>${run&&run.done[i]!=null?'✅ Habis di menit '+run.done[i]:''}</p></div>`}).join('')}
  $('#pl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||run)return;const i=+b.dataset.i;tops[i]=(tops[i]+1)%4;sfx('tap');draw()};
  $('#go').onclick=()=>{if(run&&!run.fin)return;run={m:0,s:[1,1,1,1],done:[null,null,null,null],fin:false,sun,tops:tops.slice()};api.done(0);sfx('tap');draw()};
  let acc=0;
  loop(dt=>{if(!run||run.fin)return;acc+=dt;if(acc<.12)return;acc=0;run.m++;$('#tm').textContent=run.m;
    run.tops.forEach((t,i)=>{if(run.s[i]<=0)return;const r=RT[t]*(run.sun?(t===3?2.2:1.8):1);run.s[i]=Math.max(0,run.s[i]-r/40);if(run.s[i]<=0)run.done[i]=run.m});
    draw();if(run.s.every(v=>v<=0)){run.fin=true;const order=[0,1,2,3].sort((a,b)=>run.done[a]-run.done[b]);const win=run.tops[order[0]];
      $('#info').innerHTML=`🏆 Juaranya: es dengan taburan <b>${TP[win]}</b> (habis di menit ${run.done[order[0]]}).${run.sun?' Di bawah matahari semua es lebih cepat mencair.':''}`;
      api.rec(`${run.sun?'Di bawah matahari':'Dalam rumah'}: `+order.map(i=>`${TP[run.tops[i]]} ${run.done[i]} mnt`).join(', '));
      if(win===1)api.done(1);if(run.sun)api.done(2);sfx('win')}});
  draw();
}

// ---------- 10. Larut atau tidak ----------
function labLarut(el,api){
  const IN={gula:['🍬','Gula',1,'#ffffff',null],garam:['🧂','Garam',1,'#ffffff',null],kopi:['☕','Kopi bubuk',1,'#5a3412','#8a5a30'],pasir:['🏖️','Pasir',0,'#d9b26a',null],minyak:['🫒','Minyak goreng',0,'#f2c84b',null],tepung:['🌾','Tepung',.3,'#f5f0e6','#ece6d8']};
  let warm=false,G={},stirs=0,times={};
  el.innerHTML=`<div id="cw"></div>${seg('wt',[['0','🧊 Air dingin'],['1','♨️ Air hangat']],0)}<div class="tray" id="tray">${Object.entries(IN).map(([k,t])=>`<button class="itm" data-k="${k}">${t[0]}<small>${t[1]}</small></button>`).join('')}</div><div class="row center"><button class="big blue" id="stir">🥄 Aduk!</button><button class="big white" id="new">🔄 Ganti air</button></div><p class="hint" id="info">Masukkan satu bahan, lalu aduk. Apakah bahannya larut atau tidak?</p>`;
  const {x,W,H}=mkcv($('#cw'),900,380);
  segOn('wt',v=>{warm=v==='1';G={};stirs=0});
  $('#tray').onclick=e=>{const b=e.target.closest('.itm');if(!b)return;const k=b.dataset.k;if(G[k]){toast('Bahan ini sudah ada di gelas');return}G[k]={left:1,p:Array.from({length:40},()=>({x:380+Math.random()*140,y:40+Math.random()*30,vy:0}))};stirs=0;sfx('plop')};
  $('#new').onclick=()=>{G={};stirs=0;sfx('splash')};
  let spin=0;
  $('#stir').onclick=()=>{if(!Object.keys(G).length)return toast('Masukkan bahan dulu!');stirs++;spin=1;sfx('tap');
    const msg=[];for(const k in G){const t=IN[k],g=G[k];if(t[2]===1){g.left=Math.max(0,g.left-(warm?.36:.12));if(g.left===0&&!g.done){g.done=1;msg.push(`${t[0]} ${t[1]} <b>larut</b> setelah ${stirs} kali aduk di air ${warm?'hangat':'dingin'}!`);api.rec(`${t[1]} larut setelah ${stirs}× aduk (air ${warm?'hangat':'dingin'})`);
          if(k==='gula'){api.done(0);times[warm?'w':'c']=stirs;if(times.w&&times.c)api.done(2)}}}
      else if(!g.done&&stirs>=3){g.done=1;msg.push(`${t[0]} ${t[1]} <b>tidak larut</b>${k==='minyak'?', minyak mengapung di atas air':k==='pasir'?', pasir tenggelam ke dasar':', tepung membuat air keruh lalu mengendap'}.`);api.rec(`${t[1]} tidak larut`);
        const nl=Object.keys(IN).filter(q=>IN[q][2]!==1&&G[q]&&G[q].done).length;if(nl>=2)api.done(1)}}
    if(msg.length)$('#info').innerHTML=msg.join('<br>')};
  loop((dt,now)=>{spin=Math.max(0,spin-dt);
    x.fillStyle='#f2ecff';x.fillRect(0,0,W,H);
    if(warm){x.strokeStyle='rgba(180,180,200,.6)';x.lineWidth=3;for(let i=0;i<3;i++){x.beginPath();const bx=400+i*50;x.moveTo(bx,70);x.bezierCurveTo(bx+15,50,bx-15,35,bx,15+Math.sin(now*2+i)*4);x.stroke()}}
    let tint=null;for(const k in G){const t=IN[k];if(t[4])tint=t[4]}
    const kopi=G.kopi?1-G.kopi.left:0,tep=G.tepung?1:0;
    x.fillStyle=tint&&G.kopi?mixHex('#cfe9ff','#7a4a22',kopi*.9):G.tepung?'#e8eef2':'#cfe9ff';x.fillRect(352,110,196,240);
    if(G.minyak){x.fillStyle='rgba(242,200,75,.85)';x.fillRect(352,110,196,22)}
    if(G.pasir&&G.pasir.done){x.fillStyle='#d9b26a';x.fillRect(352,332,196,18)}
    for(const k in G){const t=IN[k],g=G[k];if(k==='minyak'||(k==='pasir'&&g.done))continue;x.fillStyle=t[3];
      g.p.forEach((p,i)=>{if(i/g.p.length>=g.left&&t[2]===1)return;if(spin>0){p.x=450+Math.cos(now*6+i)*80*(i%5+1)/5;p.y=200+Math.sin(now*6+i*1.7)*90*(i%7+1)/7}else{p.vy=Math.min(p.vy+400*dt,120);p.y=Math.min(p.y+p.vy*dt,(k==='tepung'?320:340)-i%4*3)}
        x.beginPath();x.arc(p.x,p.y,k==='tepung'?3:2.5,0,7);x.strokeStyle='#999';x.lineWidth=.5;x.fill();if(t[3]==='#ffffff')x.stroke()})}
    x.strokeStyle='#7d8a99';x.lineWidth=6;x.beginPath();x.moveTo(350,60);x.lineTo(350,352);x.lineTo(550,352);x.lineTo(550,60);x.stroke();
    if(spin>0){x.strokeStyle='#9aa4b1';x.lineWidth=8;x.beginPath();x.moveTo(450+Math.cos(now*6)*50,40);x.lineTo(450+Math.cos(now*6)*70,300);x.stroke()}
    x.fillStyle='#23304a';x.font='bold 16px sans-serif';x.textAlign='center';x.fillText(warm?'air hangat ♨️':'air dingin 🧊',450,375)});
}

// ---------- 11. Menara cairan ----------
function labMenara(el,api){
  const LQ={madu:['🍯','Madu',1.42,'#e3a21a'],sirup:['🍓','Sirup',1.3,'#e8365a'],sabun:['🧴','Sabun cuci piring',1.06,'#2fbf71'],air:['💧','Air berwarna',1,'#4aa3ff'],minyak:['🫒','Minyak goreng',.92,'#f6d55c']};
  const OB={koin:['🪙','Koin',8.9],anggur:['🍇','Anggur',1.1],tutup:['🔵','Tutup botol plastik',.95],pingpong:['🏓','Bola pingpong',.1]};
  let layers=[],objs=[];
  el.innerHTML=`<div id="cw"></div><p class="hint">Tuang cairan (urutan bebas!):</p><div class="tray" id="lq">${Object.entries(LQ).map(([k,t])=>`<button class="itm" data-k="${k}">${t[0]}<small>${t[1]}</small></button>`).join('')}</div><p class="hint">Lalu jatuhkan benda:</p><div class="tray" id="ob">${Object.entries(OB).map(([k,t])=>`<button class="itm" data-k="${k}">${t[0]}<small>${t[1]}</small></button>`).join('')}</div><div class="row center"><button class="big white" id="new">🔄 Gelas baru</button></div><p class="hint" id="info">Cairan yang lebih berat akan turun ke bawah.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,460),GX=340,GW=220,BOT=430,LH=64;
  $('#lq').onclick=e=>{const b=e.target.closest('.itm');if(!b)return;const k=b.dataset.k;if(layers.some(l=>l.k===k))return toast('Cairan ini sudah dituang');
    layers.push({k,y:40,h:LH});sfx('splash');later(()=>{const n=layers.length;$('#info').innerHTML=`${LQ[k][0]} ${LQ[k][1]} ${n>1?'mencari tempatnya sesuai beratnya.':'dituang.'}`;api.rec(`Menuang ${LQ[k][1]} (urutan ke-${n})`);if(n>=3)api.done(0);if(n>=5){api.done(1);$('#info').innerHTML='🌈 Menara 5 lapis! Paling bawah madu (paling berat), paling atas minyak (paling ringan).'}},900)};
  $('#ob').onclick=e=>{const b=e.target.closest('.itm');if(!b)return;if(!layers.length)return toast('Tuang cairan dulu!');const k=b.dataset.k;if(objs.some(o=>o.k===k))return;objs.push({k,y:30,x:GX+40+objs.length*45});sfx('plop');
    later(()=>{const st=stack();const d=OB[k][2];const top=st.find(l=>LQ[l.k][2]>d);$('#info').innerHTML=`${OB[k][0]} ${OB[k][1]} ${top?`berhenti di atas lapisan <b>${LQ[top.k][1]}</b>`:'tenggelam sampai ke dasar'}.`;api.rec(`${OB[k][1]} berhenti ${top?'di atas '+LQ[top.k][1]:'di dasar'}`);if(objs.length>=3)api.done(2)},1400)};
  $('#new').onclick=()=>{layers=[];objs=[];sfx('splash')};
  const stack=()=>layers.slice().sort((a,b)=>LQ[b.k][2]-LQ[a.k][2]).reverse(); // dari atas ke bawah: ringan dulu
  loop(dt=>{const st=layers.slice().sort((a,b)=>LQ[a.k][2]-LQ[b.k][2]);let y=BOT-layers.length*LH;st.forEach(l=>{l.y+=(y-l.y)*Math.min(1,dt*2.5);y+=LH});
    x.fillStyle='#f6f1ff';x.fillRect(0,0,W,H);
    layers.forEach(l=>{x.fillStyle=LQ[l.k][3];x.globalAlpha=.88;x.fillRect(GX,l.y,GW,l.h);x.globalAlpha=1});
    st.forEach(l=>{x.fillStyle='#23304a';x.font='bold 15px sans-serif';x.textAlign='left';x.fillText(LQ[l.k][1],GX+GW+18,l.y+LH/2+5)});
    const fromTop=layers.slice().sort((a,b)=>a.y-b.y);
    objs.forEach(o=>{const d=OB[o.k][2];const tl=fromTop.find(l=>LQ[l.k][2]>d);const ty=tl?tl.y-14:BOT-14;o.y+=(ty-o.y)*Math.min(1,dt*2);x.font='30px sans-serif';x.textAlign='center';x.fillText(OB[o.k][0],o.x,o.y+10)});
    x.strokeStyle='#8a97a8';x.lineWidth=6;x.beginPath();x.moveTo(GX-3,60);x.lineTo(GX-3,BOT+3);x.lineTo(GX+GW+3,BOT+3);x.lineTo(GX+GW+3,60);x.stroke();
    x.fillStyle='#8a97a8';x.font='bold 14px sans-serif';x.textAlign='right';x.fillText('ringan ⬆️',GX-14,90);x.fillText('berat ⬇️',GX-14,BOT-6)});
}

// ---------- 12. Bunga berubah warna ----------
function labBunga(el,api){
  const CL=[['tanpa','Tanpa pewarna',null],['merah','Merah','#e8365a'],['biru','Biru','#2b6ee9'],['ungu','Ungu','#8e44c9'],['dua','Merah + Biru','split']];
  let v=[1,2,0],t=0;
  el.innerHTML=`<div class="row center"><div class="pill" style="font-size:22px">🕐 <span id="tm">0</span> jam</div><button class="big green" id="wait">⏩ Tunggu 6 jam</button><button class="big white" id="rs">🔄 Ulang</button></div><p class="hint">Pilih pewarna untuk setiap vas sebelum menunggu. Vas ketiga bisa dibelah batangnya!</p><div class="pots" id="vs"></div><p class="hint" id="info">Bunga putih ditaruh di air berpewarna…</p>`;
  function flower(c,f){const col=c===null?'#ffffff':c==='split'?null:mixHex('#ffffff',c,f);const L=c==='split'?mixHex('#ffffff','#e8365a',f):col,R=c==='split'?mixHex('#ffffff','#2b6ee9',f):col;
    let s=`<svg viewBox="0 0 160 230"><rect width="160" height="230" rx="14" fill="#eef7ff"/>`;
    const stemC=c===null?'#4caf50':c==='split'?null:mixHex('#4caf50',c,Math.min(1,f*1.6)*.6);
    if(c==='split'){s+=`<path d="M78 90 L78 175 L70 205" stroke="${mixHex('#4caf50','#e8365a',Math.min(1,f*1.6)*.6)}" stroke-width="5" fill="none"/><path d="M82 90 L82 175 L90 205" stroke="${mixHex('#4caf50','#2b6ee9',Math.min(1,f*1.6)*.6)}" stroke-width="5" fill="none"/>`}
    else s+=`<path d="M80 90 L80 205" stroke="${stemC}" stroke-width="7" fill="none"/>`;
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,px=80+Math.cos(a)*26,py=62+Math.sin(a)*26;s+=`<ellipse cx="${px}" cy="${py}" rx="17" ry="11" transform="rotate(${a*57.3} ${px} ${py})" fill="${Math.cos(a)<0?L:R}" stroke="#ddd"/>`}
    s+=`<circle cx="80" cy="62" r="13" fill="#ffd84a"/>`;
    if(c==='split')s+=`<path d="M56 160 h20 v60 h-20z" fill="${mixHex('#cfe9ff','#e8365a',.7)}" opacity=".8"/><path d="M84 160 h20 v60 h-20z" fill="${mixHex('#cfe9ff','#2b6ee9',.7)}" opacity=".8"/>`;
    else s+=`<path d="M50 160 h60 l-6 60 h-48z" fill="${c?mixHex('#cfe9ff',c,.7):'#cfe9ff'}" opacity=".8"/>`;
    return s+`<path d="M48 158 h64 l-6 64 h-52z" fill="none" stroke="#8a97a8" stroke-width="3"/></svg>`}
  function draw(){const f=clamp((t-2)/22,0,1);$('#tm').textContent=t;$('#vs').innerHTML=v.map((k,i)=>`<div class="pot"><b>Vas ${'ABC'[i]}</b>${flower(CL[k][2],f)}<div class="seg">${CL.map((c,j)=>j===4&&i!==2?'':`<button data-i="${i}" data-c="${j}" class="${k===j?'on':''}" ${t?'disabled':''}>${c[1]}</button>`).join('')}</div></div>`).join('');$('#wait').disabled=t>=24}
  $('#vs').onclick=e=>{const b=e.target.closest('[data-c]');if(!b||t)return;v[+b.dataset.i]=+b.dataset.c;sfx('tap');draw()};
  $('#wait').onclick=()=>{t=Math.min(24,t+6);sfx('grow');draw();
    if(t===6)$('#info').textContent='Air berpewarna mulai naik lewat batang…';
    if(t>=24){const ks=v.map(k=>CL[k][0]);if(ks.some(k=>k!=='tanpa'))api.done(0);if(ks.includes('dua')){api.done(1)}if(ks.includes('tanpa')&&ks.some(k=>k!=='tanpa'))api.done(2);
      $('#info').innerHTML=ks.includes('dua')?'🌸 Bunga <b>dua warna</b>! Setiap belahan batang membawa air ke sisi kelopak yang berbeda.':'🌼 Kelopak bunga berubah warna! Air berpewarna naik dari batang sampai ke kelopak.';
      v.forEach((k,i)=>api.rec(`Vas ${'ABC'[i]} (${CL[k][1]}) setelah 24 jam: ${k?'kelopak berwarna':'tetap putih'}`))}};
  $('#rs').onclick=()=>{t=0;sfx('tap');draw()};draw();
}

// ---------- 13. Siklus hidup ----------
const SV={kepompong:'<svg viewBox="0 0 40 40" width="40" height="40"><path d="M20 2 L20 7" stroke="#6b4a2f" stroke-width="2"/><ellipse cx="20" cy="22" rx="9" ry="15" fill="#7cbf4a"/><path d="M13 16 q7 4 14 0 M13 24 q7 4 14 0" stroke="#4e8a2a" stroke-width="1.5" fill="none"/></svg>',
  telurkatak:'<svg viewBox="0 0 40 40" width="40" height="40">'+[[12,14],[22,12],[30,18],[16,24],[26,26],[20,32],[10,30]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#d9eef7" stroke="#9cc"/><circle cx="${a}" cy="${b}" r="2.2" fill="#222"/>`).join('')+'</svg>',
  berudu:'<svg viewBox="0 0 40 40" width="40" height="40"><ellipse cx="14" cy="20" rx="9" ry="7" fill="#4a3b2a"/><path d="M22 20 q8 -6 16 2 q-8 2 -16 0" fill="#4a3b2a"/><circle cx="11" cy="18" r="1.5" fill="#fff"/></svg>',
  katakmuda:'<svg viewBox="0 0 40 40" width="40" height="40"><ellipse cx="17" cy="20" rx="10" ry="8" fill="#5a9e3a"/><path d="M26 21 q7 -2 11 2" stroke="#5a9e3a" stroke-width="4" fill="none"/><path d="M10 26 l-5 6 M22 26 l3 7" stroke="#5a9e3a" stroke-width="3"/><circle cx="12" cy="15" r="2.5" fill="#fff"/><circle cx="12" cy="15" r="1.2" fill="#222"/></svg>'};
function labSiklus(el,api){
  const AN={kupu:{n:'🦋 Kupu-kupu',s:[['🥚','Telur','Diletakkan induk di bawah daun.'],['🐛','Ulat','Makan daun terus sampai gendut.'],[SV.kepompong,'Kepompong','Di dalamnya, ulat berubah bentuk.'],['🦋','Kupu-kupu','Keluar dan mengepakkan sayap!']]},
    katak:{n:'🐸 Katak',s:[[SV.telurkatak,'Telur katak','Berkelompok di dalam air.'],[SV.berudu,'Berudu','Hidup di air, bernapas dengan insang, punya ekor.'],[SV.katakmuda,'Katak muda','Kaki tumbuh, ekor memendek.'],['🐸','Katak dewasa','Bisa hidup di darat dan di air.']]},
    ayam:{n:'🐔 Ayam',s:[['🥚','Telur','Dierami induk sekitar 21 hari.'],['🐣','Menetas','Anak ayam memecahkan cangkang.'],['🐥','Anak ayam','Berbulu halus dan ikut induknya.'],['🐔','Ayam dewasa','Bisa bertelur lagi.']]}};
  const KEYS=Object.keys(AN);let cur='kupu',placed=0,ord=[];
  el.innerHTML=`${seg('an',KEYS.map(k=>[k,AN[k].n]),0)}<div id="cyc" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0"></div><p class="hint">Ketuk kartu sesuai urutan, mulai dari yang paling awal:</p><div class="tray" id="cards"></div><p class="hint" id="info">Bagaimana hewan ini tumbuh?</p>`;
  const ic=s=>s.startsWith('<svg')?s:`<span style="font-size:40px;line-height:40px">${s}</span>`;
  function start(){placed=0;ord=shuffle([0,1,2,3]);const A=AN[cur];
    $('#cyc').innerHTML=A.s.map((_,i)=>`<div class="pot" id="sl${i}" style="min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:3px dashed #e7dcbc"><b style="font-size:26px;color:#ccc">${i+1}</b></div>`).join('');
    $('#cards').innerHTML=ord.map(i=>`<button class="itm" data-i="${i}">${ic(A.s[i][0])}<small>${A.s[i][1]}</small></button>`).join('')}
  $('#cards').onclick=e=>{const b=e.target.closest('.itm');if(!b||b.classList.contains('used'))return;const i=+b.dataset.i,A=AN[cur];
    if(i===placed){b.classList.add('used');const s=$('#sl'+i);s.style.border='3px solid #1fa95b';s.innerHTML=`${ic(A.s[i][0])}<b>${A.s[i][1]}</b><small style="font-size:13px;line-height:1.2">${A.s[i][2]}</small>`;sfx('ok');placed++;
      if(placed===4){api.done(KEYS.indexOf(cur));api.rec(`Siklus hidup ${A.n}: `+A.s.map(s=>s[1]).join(' → '));$('#info').innerHTML=`🔄 Lengkap! ${cur==='ayam'?'Anak ayam mirip induknya sejak menetas.':'Bentuknya berubah total. Ini disebut <b>metamorfosis</b>!'} Lalu siklusnya berulang lagi.`;
        let k=0;const anim=()=>{for(let j=0;j<4;j++)$('#sl'+j).style.background=j===k%4?'#fff3cf':'';k++;if(k<9)later(anim,450);else for(let j=0;j<4;j++)$('#sl'+j).style.background=''};anim();sfx('win')}}
    else{b.classList.add('wig');sfx('no');setTimeout(()=>b.classList.remove('wig'),400);$('#info').textContent='Hmm, bukan yang itu. Tahap mana yang terjadi lebih dulu?'}};
  segOn('an',v=>{cur=v;start();$('#info').textContent='Bagaimana hewan ini tumbuh?'});start();
}

// ---------- 14. Rantai makanan sawah ----------
function labRantai(el,api){
  const SP=[['🌾','Padi'],['🐭','Tikus'],['🐍','Ular'],['🦅','Elang']];let placed=0,ord=shuffle([0,1,2,3]);
  let P=[100,20,6,2],ular=true,elang=true,season=0,noUlar=0,back=0;
  el.innerHTML=`<h3 style="margin-top:0">1️⃣ Susun rantai makanan di sawah</h3><p class="hint">Ketuk mulai dari yang <b>dimakan</b> paling awal:</p><div class="row center" id="chain" style="font-size:44px;min-height:64px"></div><div class="tray" id="cards">${ord.map(i=>`<button class="itm" data-i="${i}">${SP[i][0]}<small>${SP[i][1]}</small></button>`).join('')}</div>
  <h3>2️⃣ Sawah dari musim ke musim</h3><div class="card" style="background:#f3fbe9;padding:12px" id="pop"></div>
  <div class="row center"><button class="big white" id="u">🐍 Tangkap semua ular</button><button class="big white" id="e">🦅 Usir semua elang</button><button class="big green" id="season">⏭️ Musim berikutnya</button></div><p class="hint" id="info">Apa yang terjadi kalau satu hewan hilang?</p>`;
  function target(){if(!ular)return [10,130,0,elang?1:0];if(!elang)return [85,12,16,0];return [100,20,6,2]}
  function draw(){$('#pop').innerHTML=SP.map(([e,n],i)=>{const k=Math.round(P[i]/[10,4,1,1][i]);return `<div class="row" style="gap:6px;margin:2px 0"><b style="width:80px">${n}</b><span style="font-size:22px;letter-spacing:-4px;flex:1;overflow:hidden;white-space:nowrap">${e.repeat(Math.min(26,k))||'—'}</span><b>${Math.round(P[i])}</b></div>`}).join('')+`<p class="soft" style="margin:4px 0 0">Musim ke-${season}</p>`;
    $('#u').textContent=ular?'🐍 Tangkap semua ular':'🐍 Kembalikan ular';$('#e').textContent=elang?'🦅 Usir semua elang':'🦅 Kembalikan elang'}
  $('#cards').onclick=e=>{const b=e.target.closest('.itm');if(!b||b.classList.contains('used'))return;const i=+b.dataset.i;
    if(i===placed){b.classList.add('used');$('#chain').innerHTML+=(placed?'<span style="font-size:26px">➡️</span>':'')+SP[i][0];placed++;sfx('ok');if(placed===4){api.done(0);api.rec('Rantai makanan sawah: padi → tikus → ular → elang');$('#info').innerHTML='✅ Padi dimakan tikus, tikus dimakan ular, ular dimakan elang!'}}
    else{b.classList.add('wig');sfx('no');setTimeout(()=>b.classList.remove('wig'),400)}};
  $('#u').onclick=()=>{ular=!ular;if(ular){back=noUlar>=3?1:0;if(P[2]<1)P[2]=2}else{P[2]=0;back=0}noUlar=0;sfx('tap');draw()};
  $('#e').onclick=()=>{elang=!elang;if(elang&&P[3]<1)P[3]=1;if(!elang)P[3]=0;sfx('tap');draw()};
  $('#season').onclick=()=>{season++;const T=target();
    // perubahan bertahap: tikus bereaksi dulu, padi menyusul
    P[1]+=(T[1]-P[1])*.5;P[2]+=(T[2]-P[2])*.45;P[3]+=(T[3]-P[3])*.4;const pt=P[1]>60?10:T[0];P[0]+=(pt-P[0])*(P[1]>40?.45:.35);
    sfx('grow');draw();
    if(!ular){noUlar++;$('#info').innerHTML=P[0]<40?'😱 Tikus makin banyak dan memakan padi. <b>Petani gagal panen!</b>':'Tanpa ular, tikus berkembang biak dengan cepat…';if(noUlar>=3){api.done(1);if(noUlar===3)api.rec('Tanpa ular selama 3 musim → tikus banyak sekali, padi habis')}}
    else if(!elang)$('#info').textContent='Tanpa elang, ular makin banyak dan tikus makin sedikit.';
    else{if(back){back++;if(Math.abs(P[1]-20)<4&&P[0]>85){api.done(2);$('#info').innerHTML='🌾 Ular kembali, jumlah tikus terkendali, padi tumbuh subur lagi. <b>Alam seimbang!</b>';api.rec('Ular dikembalikan → sawah seimbang lagi')}else $('#info').textContent='Ular kembali memangsa tikus… tunggu beberapa musim.'}else $('#info').textContent='Semua hewan ada. Sawah seimbang.'}};
  draw();
}

// ---------- 15. Fase bulan ----------
function labBulan(el,api){
  let day=0,play=false;
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div><div class="row center"><button class="big blue" id="pl">▶️ Putar bulan</button></div><p class="hint" id="info">Geser hari untuk memutar bulan mengelilingi bumi.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,440),EX=270,EY=220,R=140,MX=690,MY=200,MR=110;
  const sl=ctl($('#ct'),{lab:'📅 Hari ke-',min:0,max:29.5,step:.5,val:0,fmt:v=>v,on:v=>day=v});
  $('#pl').onclick=()=>{play=!play;$('#pl').textContent=play?'⏸️ Berhenti':'▶️ Putar bulan'};
  const NAMES=[[1,'Bulan baru 🌑'],[6.4,'Bulan sabit awal 🌒'],[8.4,'Bulan separuh 🌓'],[13.8,'Bulan cembung 🌔'],[15.8,'Bulan purnama 🌕'],[21.1,'Bulan cembung akhir 🌖'],[23.1,'Bulan separuh akhir 🌗'],[28.5,'Bulan sabit akhir 🌘'],[30,'Bulan baru 🌑']];
  let last='';
  loop((dt,now)=>{if(play){day=(day+dt*3)%29.5;sl.value=day;sl.nextSibling.textContent=day.toFixed(1)}
    const th=day/29.53*Math.PI*2,k=(1-Math.cos(th))/2,wax=th<Math.PI;
    x.fillStyle='#0d1030';x.fillRect(0,0,W,H);for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,.6)';x.fillRect((i*137)%W,(i*71)%H,2,2)}
    x.fillStyle='#ffd84a';x.font='bold 15px sans-serif';x.textAlign='left';x.fillText('☀️ cahaya matahari ➡️',10,26);
    for(let y=60;y<H;y+=60){x.strokeStyle='rgba(255,216,74,.25)';x.lineWidth=2;x.beginPath();x.moveTo(0,y);x.lineTo(60,y);x.stroke()}
    x.strokeStyle='rgba(255,255,255,.2)';x.setLineDash([4,6]);x.beginPath();x.arc(EX,EY,R,0,7);x.stroke();x.setLineDash([]);
    x.fillStyle='#2b7de9';x.beginPath();x.arc(EX,EY,34,0,7);x.fill();x.fillStyle='#1fa95b';x.beginPath();x.arc(EX-8,EY-6,14,0,7);x.arc(EX+12,EY+10,10,0,7);x.fill();
    x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(EX,EY,34,-Math.PI/2,Math.PI/2);x.fill();
    const ma=Math.PI-th,mx=EX+Math.cos(ma)*R,my=EY-Math.sin(ma)*R;
    x.fillStyle='#555';x.beginPath();x.arc(mx,my,16,0,7);x.fill();x.fillStyle='#eee';x.beginPath();x.arc(mx,my,16,Math.PI/2,Math.PI*1.5);x.fill();
    x.fillStyle='#fff';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText('bumi',EX,EY+52);x.fillText('bulan',mx,my-22);
    // tampilan dari bumi
    x.fillStyle='rgba(255,255,255,.08)';rrect(x,MX-150,MY-140,300,330,20);x.fill();x.fillStyle='#ccd';x.fillText('Dilihat dari bumi:',MX,MY-118);
    x.fillStyle='#2a2d48';x.beginPath();x.arc(MX,MY,MR,0,7);x.fill();
    x.fillStyle='#f4f1dc';x.beginPath();x.arc(MX,MY,MR,-Math.PI/2,Math.PI/2,!wax);x.fill();
    const rx=MR*Math.abs(Math.cos(th));x.fillStyle=k<.5?'#2a2d48':'#f4f1dc';x.beginPath();x.ellipse(MX,MY,rx,MR,0,0,7);x.fill();
    const nm=NAMES.find(n=>day<n[0])[1];x.fillStyle='#fff';x.font='bold 22px sans-serif';x.fillText(nm,MX,MY+MR+40);
    if(nm!==last){last=nm;if(/purnama/.test(nm))api.done(0);if(/baru/.test(nm)&&day>0)api.done(1);if(/separuh/.test(nm))api.done(2);if(!play)api.rec(`Hari ke-${day}: ${nm}`)}
  });
}

// ---------- 16. Berat di planet lain ----------
function labPlanet(el,api){
  const PL=[['merkurius','Merkurius',.38,'#b1a89a'],['venus','Venus',.91,'#e8c27a'],['bumi','Bumi',1,'#4a90e2'],['bulan','Bulan',.17,'#c9c9c9'],['mars','Mars',.38,'#d1603d'],['jupiter','Jupiter',2.53,'#d9a066'],['saturnus','Saturnus',1.07,'#e8d39a'],['uranus','Uranus',.89,'#8fd8e0'],['neptunus','Neptunus',1.14,'#4a6fe3']];
  let cur=2,kg=25,jump=null,vis={bumi:1};
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div><div class="tray" id="pl" style="grid-template-columns:repeat(auto-fill,minmax(92px,1fr))">${PL.map((p,i)=>`<button class="itm" data-i="${i}" style="border-color:${i===2?'#2b7de9':'transparent'}"><span style="display:inline-block;width:34px;height:34px;border-radius:50%;background:${p[3]}"></span><small>${p[1]}</small></button>`).join('')}</div><div class="row center"><button class="big" id="go">🦘 Lompat!</button></div><p class="hint" id="info">Pilih planet, lalu lihat berat badanmu dan seberapa tinggi kamu bisa melompat.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,420),GY=360;
  ctl($('#ct'),{lab:'⚖️ Berat badanmu di Bumi',min:15,max:45,val:kg,fmt:v=>v+' kg',on:v=>kg=v});
  $('#pl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;cur=+b.dataset.i;$('#pl').querySelectorAll('.itm').forEach(q=>q.style.borderColor=q===b?'#2b7de9':'transparent');sfx('whoosh');
    const p=PL[cur];vis[p[0]]=1;$('#info').innerHTML=`Di <b>${p[1]}</b>, timbangan menunjukkan <b>${(kg*p[2]).toFixed(1)} kg</b>. ${p[2]<1?'Lebih ringan dari di Bumi!':p[2]>1.2?'Jauh lebih berat!':'Hampir sama dengan di Bumi.'}`;
    api.rec(`Di ${p[1]}: ${(kg*p[2]).toFixed(1)} kg (di Bumi ${kg} kg)`);if(Object.keys(vis).length>=4)api.done(0);if(p[0]==='jupiter')api.done(2)};
  $('#go').onclick=()=>{if(jump)return;const g=PL[cur][2];jump={t:0,T:.9*Math.sqrt(1/g),h:Math.min(300,55/g)};sfx('boing');if(PL[cur][0]==='bulan')api.done(1)};
  loop(dt=>{const p=PL[cur];let y=0;if(jump){jump.t+=dt;const s=jump.t/jump.T;if(s>=1)jump=null;else y=jump.h*4*s*(1-s)}
    x.fillStyle='#0d1030';x.fillRect(0,0,W,H);for(let i=0;i<50;i++){x.fillStyle='rgba(255,255,255,.7)';x.fillRect((i*173)%W,(i*59)%300,2,2)}
    x.fillStyle=p[3];x.beginPath();x.ellipse(450,GY+500,900,520,0,0,7);x.fill();
    if(p[0]==='saturnus'||p[0]==='jupiter'){x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<5;i++){x.fillRect(0,GY+8+i*14,W,5)}}
    x.font='64px sans-serif';x.textAlign='center';x.fillText('🧑‍🚀',300,GY-y);
    x.fillStyle='#fff';rrect(x,560,GY-110,180,90,14);x.fill();x.fillStyle='#23304a';x.font='bold 16px sans-serif';x.fillText('timbangan',650,GY-86);x.font='bold 32px sans-serif';x.fillText((kg*p[2]).toFixed(1)+' kg',650,GY-44);
    x.fillStyle='#fff';x.font='bold 26px sans-serif';x.fillText('Di '+p[1],450,44);
    if(y>0){x.font='bold 15px sans-serif';x.fillText(`lompatan ${(55/p[2]/100).toFixed(1)} m`,300,GY-y-70)}});
}

// ---------- 17. Panel surya ----------
function labSurya(el,api){
  let jam=9,tilt=50,cloudy=false,bat=0,spin=0;
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div><div class="row center"><button class="big white" id="cl">☁️ Datangkan awan</button></div><div class="box yellow"><b>🔋 Baterai:</b><div style="height:20px;background:#fff;border-radius:10px;overflow:hidden;margin-top:4px"><i id="bt" style="display:block;height:100%;width:0;background:#1fa95b"></i></div></div><p class="hint" id="info">Arahkan panel surya ke matahari untuk memutar kipas.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,420),PX=450,PY=330;
  ctl($('#ct'),{lab:'🕐 Jam',min:6,max:18,step:.5,val:jam,fmt:v=>String(Math.floor(v)).padStart(2,'0')+':'+(v%1?'30':'00'),on:v=>jam=v});
  ctl($('#ct'),{lab:'📐 Kemiringan panel',min:-70,max:70,val:50,fmt:v=>v+'°',on:v=>tilt=v});
  $('#cl').onclick=()=>{cloudy=!cloudy;$('#cl').textContent=cloudy?'☀️ Usir awan':'☁️ Datangkan awan';sfx('whoosh')};
  let fl0=0,fl1=0;
  loop((dt,now)=>{const a=Math.PI*(jam-6)/12,sx=PX-380*Math.cos(a),sy=PY-260*Math.sin(a);
    const sd=Math.atan2(-(sy-PY),sx-PX),nd=Math.PI/2-tilt*Math.PI/180;const pw=Math.max(0,Math.cos(sd-nd))*Math.pow(Math.max(0,Math.sin(a)),.35)*(cloudy?.25:1);
    spin+=pw*dt*20;bat=Math.min(1,bat+pw*dt*.06);$('#bt').style.width=bat*100+'%';
    if(pw>.3&&!fl0){fl0=1;api.done(0)}if(pw>=.95){api.done(1);if(!fl1){fl1=1;api.rec(`Jam ${jam}, panel miring ${tilt}° → tenaga penuh!`)}}else fl1=0;if(bat>=1)api.done(2);
    $('#info').innerHTML=pw>=.95?'⚡ <b>Tenaga penuh!</b> Panel menghadap tepat ke matahari.':pw>.5?'Kipas berputar. Coba arahkan lebih tepat ke matahari.':cloudy&&pw>0?'Awan menghalangi cahaya matahari, tenaganya kecil.':pw>0?'Tenaganya kecil. Putar panel ke arah matahari.':'Panel tidak mendapat cahaya.';
    const day=Math.sin(a);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,day>.2?'#5fb4f0':'#f0a36a');g.addColorStop(1,'#fff3d6');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#ffd84a';x.beginPath();x.arc(sx,sy,30,0,7);x.fill();
    if(pw>0&&!cloudy){x.strokeStyle='rgba(255,216,74,.5)';x.lineWidth=3;x.setLineDash([10,10]);x.lineDashOffset=-now*40;x.beginPath();x.moveTo(sx,sy);x.lineTo(PX,PY-20);x.stroke();x.setLineDash([])}
    if(cloudy){cloud(x,sx,sy+10,1,'rgba(240,240,245,.95)')}
    x.fillStyle='#7bc96f';x.fillRect(0,PY+30,W,H-PY-30);
    x.fillStyle='#555';x.fillRect(PX-4,PY-10,8,40);x.save();x.translate(PX,PY-12);x.rotate(tilt*Math.PI/180);x.fillStyle='#1b3a6b';x.fillRect(-70,-8,140,12);x.strokeStyle='#8fb3e8';x.lineWidth=1;for(let i=-60;i<=60;i+=20){x.beginPath();x.moveTo(i,-8);x.lineTo(i,4);x.stroke()}x.restore();
    // kabel & kipas
    x.strokeStyle='#333';x.lineWidth=3;x.beginPath();x.moveTo(PX,PY+20);x.quadraticCurveTo(600,PY+40,720,PY-40);x.stroke();
    x.fillStyle='#666';x.fillRect(716,PY-40,8,70);x.save();x.translate(720,PY-50);x.rotate(spin);x.fillStyle='#ff5a5f';for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.ellipse(0,-24,10,24,0,0,7);x.fill()}x.restore();x.fillStyle='#333';x.beginPath();x.arc(720,PY-50,6,0,7);x.fill();
    x.fillStyle='#23304a';x.font='bold 16px sans-serif';x.textAlign='center';x.fillText('Tenaga: '+Math.round(pw*100)+'%',720,PY+60)});
}

// ---------- 18. Reaksi berantai domino ----------
function labDomino(el,api){
  let gap=30,grow=false,D=[],run=false;
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div>${seg('md',[['0','Domino sama besar'],['1','Domino makin besar']],0)}<div class="row center"><button class="big" id="go">👉 Dorong!</button><button class="big white" id="rs">🔄 Susun ulang</button></div><p class="hint" id="info">Atur jarak antar-domino, lalu dorong yang pertama.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,360),GY=320;
  function build(){D=[];let px=60;const n=grow?8:13;for(let i=0;i<n;i++){const h=grow?28*Math.pow(1.32,i):70,w=Math.max(8,h*.17);D.push({x:px,h,w,th:0,om:0,on:false});px+=w+gap*(grow?Math.pow(1.32,i)*.45:1)}run=false}
  ctl($('#ct'),{lab:'↔️ Jarak antar-domino',min:10,max:90,val:gap,fmt:v=>v+' mm',on:v=>{gap=v;if(!run)build()}});
  segOn('md',v=>{grow=v==='1';build()});
  $('#go').onclick=()=>{if(run)return;build();run=true;D[0].on=true;D[0].om=1.5;sfx('click')};$('#rs').onclick=()=>{build();sfx('tap')};
  build();let ended=false;
  loop(dt=>{if(run){let moving=false;D.forEach((d,i)=>{if(!d.on||d.th>=Math.PI/2-.02)return;moving=true;const nx=D[i+1];
      const lim=nx&&nx.on?Math.PI/2:(nx?Math.asin(Math.min(1,(nx.x-d.x-d.w)/d.h)):Math.PI/2);
      d.om+=9*Math.sin(d.th+.08)*dt*(70/d.h)**.5;d.th=Math.min(lim,d.th+d.om*dt);
      if(nx&&!nx.on&&d.th>=lim-.001&&(nx.x-d.x-d.w)<d.h){nx.on=true;nx.om=d.om*.7;sfx('clack')}
      if(nx&&(nx.x-d.x-d.w)>=d.h&&d.th>=Math.PI/2-.03){d.th=Math.PI/2}
      if(nx&&nx.on&&d.th<nx.th)d.th=Math.min(Math.PI/2,d.th+dt*2)});
      if(!moving&&!ended){ended=true;run=false;const n=D.filter(d=>d.on).length,all=n===D.length;
        $('#info').innerHTML=all?(grow?`🎉 Domino kecil berhasil menjatuhkan domino yang <b>${(D[D.length-1].h/D[0].h).toFixed(0)}× lebih besar</b>!`:'🎉 Semua domino jatuh berantai!'):`🛑 Rantainya <b>berhenti</b> di domino ke-${n}. Jaraknya terlalu jauh, domino tidak sampai menyentuh domino berikutnya.`;
        api.rec(`${grow?'Domino makin besar':'Domino sama'}, jarak ${gap} mm → ${all?'semua jatuh':'berhenti di domino ke-'+n}`);
        if(all&&!grow)api.done(0);if(!all)api.done(1);if(all&&grow){api.done(2);sfx('win')}}} else ended=false;
    x.fillStyle='#fdf3e7';x.fillRect(0,0,W,H);x.fillStyle='#c98b4f';x.fillRect(0,GY,W,H-GY);
    D.forEach((d,i)=>{x.save();x.translate(d.x+d.w,GY);x.rotate(d.th);x.fillStyle=['#ff5a5f','#2b7de9','#ffc93c','#1fa95b','#8e44c9'][i%5];rrect(x,-d.w,-d.h,d.w,d.h,3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-d.w/2,-d.h*.3,Math.max(1.5,d.w*.15),0,7);x.arc(-d.w/2,-d.h*.7,Math.max(1.5,d.w*.15),0,7);x.fill();x.restore()});
    if(!run&&D[0].th===0){x.font='34px sans-serif';x.textAlign='center';x.fillText('👉',30,GY-40)}});
}

// ---------- 19. Penyaring air ----------
function labSaring(el,api){
  const M={kerikil:['🪨','Kerikil','#9a9a9a'],pasir:['🏖️','Pasir','#e3c48a'],arang:['⚫','Arang','#2d2d2d'],kapas:['☁️','Kapas','#ffffff']};
  let L=[],out=null;
  el.innerHTML=`<div class="row center" style="align-items:flex-end;gap:30px"><div style="text-align:center"><div style="width:150px;height:60px;border-radius:12px 12px 0 0;background:#8b5a2b;opacity:.85;margin:0 auto" id="dirty"></div><div id="bot" style="width:150px;border:5px solid #8a97a8;border-top:0;border-radius:0 0 30px 30px;overflow:hidden;background:#fff"></div><b>Botol penyaring</b></div>
  <div style="text-align:center"><div style="width:120px;height:150px;border:5px solid #8a97a8;border-top:0;border-radius:0 0 18px 18px;position:relative;background:#fff"><div id="cup" style="position:absolute;bottom:0;left:0;right:0;height:0;transition:height 1.5s,background 1.5s"></div></div><b>Hasil saringan</b></div></div>
  <p class="hint">Ketuk bahan untuk mengisi botol dari <b>atas ke bawah</b>:</p><div class="tray" id="tray">${Object.entries(M).map(([k,t])=>`<button class="itm" data-k="${k}">${t[0]}<small>${t[1]}</small></button>`).join('')}</div>
  <div class="row center"><button class="big blue" id="go">🌊 Tuang air kotor</button><button class="big white" id="rs">🔄 Kosongkan botol</button></div><div class="box red">⚠️ Air hasil saringan <b>belum aman diminum</b>, karena kuman tidak tersaring. Air minum harus direbus dulu.</div><p class="hint" id="info">Susun lapisan penyaring, lalu tuang air kotor.</p>`;
  function draw(){$('#bot').innerHTML=[0,1,2,3].map(i=>{const k=L[i];return `<div style="height:48px;display:grid;place-items:center;font-weight:800;font-size:14px;background:${k?M[k][2]:'#f6f6f6'};color:${k==='arang'?'#fff':'#23304a'};border-top:2px dashed #ddd;${k==='kerikil'?'background-image:radial-gradient(circle,#777 30%,transparent 32%);background-size:14px 14px':''}${k==='pasir'?'background-image:radial-gradient(circle,#c9a467 25%,transparent 27%);background-size:6px 6px':''}">${k?M[k][1]:'kosong'}</div>`}).join('')}
  $('#tray').onclick=e=>{const b=e.target.closest('.itm');if(!b)return;const k=b.dataset.k;if(L.includes(k))return toast('Bahan ini sudah dipakai');if(L.length>=4)return;L.push(k);sfx('plop');draw()};
  $('#rs').onclick=()=>{L=[];$('#cup').style.height='0';sfx('tap');draw()};
  $('#go').onclick=()=>{if(!L.length)return toast('Isi botol dengan bahan penyaring dulu!');sfx('splash');
    let c=.1+(L.includes('kapas')?.15:0)+(L.includes('pasir')?.3:0)+(L.includes('arang')?.25:0)+(L.includes('kerikil')?.1:0);if(!L.includes('kapas')&&L.includes('pasir'))c-=.12;
    const best=L.join()==='kerikil,pasir,arang,kapas';if(best)c+=.1;else if(L.length===4)c-=.05;c=clamp(c,0,1);
    $('#cup').style.height='0';later(()=>{$('#cup').style.height='75%';$('#cup').style.background=mixHex('#8b5a2b','#d8f1ff',c)},300);
    later(()=>{$('#info').innerHTML=c>=.99?'💎 <b>Sangat jernih!</b> Urutan sempurna: kerikil menyaring kotoran besar, pasir yang kecil, arang menyerap bau dan warna, kapas menahan sisa butiran.':c>=.8?'✨ Air jauh lebih jernih! Bisakah urutannya lebih baik lagi?':c>=.5?'Airnya sedikit lebih bersih. Tambahkan lapisan lain.':'Airnya masih keruh.';
      api.rec(`Lapisan ${L.join(' → ')} → kejernihan ${Math.round(c*100)}%`);api.done(0);if(L.length===4&&c>=.8)api.done(1);if(c>=.99){api.done(2);sfx('win')}},1600)};
  draw();
}

// ---------- 20. Bangunan tahan gempa ----------
function labGempa(el,api){
  let n=3,wide=false,brace=false,damp=false,pow=5,q=null;
  el.innerHTML=`<div id="cw"></div><div class="ctls" id="ct"></div>${seg('al',[['0','Alas sempit'],['1','Alas lebar']],0)}<div class="row center"><button class="big white" id="br">✖️ Penguat silang: tidak</button><button class="big white" id="dp">🛞 Peredam karet: tidak</button></div><div class="row center"><button class="big" id="go">🌋 Gempa!</button></div><p class="hint" id="info">Rancang bangunan, lalu uji dengan gempa.</p>`;
  const {x,W,H}=mkcv($('#cw'),900,460),GY=420,FH=46;
  ctl($('#ct'),{lab:'🏢 Jumlah lantai',min:1,max:6,val:n,on:v=>{if(!q)n=v}});
  ctl($('#ct'),{lab:'💥 Kekuatan gempa',min:1,max:10,val:pow,on:v=>{if(!q)pow=v}});
  segOn('al',v=>{if(!q)wide=v==='1'});
  $('#br').onclick=()=>{if(q)return;brace=!brace;$('#br').textContent='✖️ Penguat silang: '+(brace?'ya':'tidak');sfx('tap')};
  $('#dp').onclick=()=>{if(q)return;damp=!damp;$('#dp').textContent='🛞 Peredam karet: '+(damp?'ya':'tidak');sfx('tap')};
  const stress=()=>pow*(.4+n*.18)*(wide?.85:1.3)*(brace?.55:1)*(damp?.6:1);
  $('#go').onclick=()=>{if(q)return;const s=stress();q={t:0,s,fail:s>4.2,fall:0,n,pow};noise(3.5,.25,90,'lowpass');};
  loop(dt=>{let g=0,sway=0;if(q){q.t+=dt;const on=q.t<3.5;g=on?Math.sin(q.t*22)*q.pow*1.6:0;sway=on?Math.sin(q.t*22-.8)*Math.min(q.s,4.2)*3.2*(damp?.6:1):0;
      if(q.fail&&q.t>1.4)q.fall+=dt;if(q.t>4.2){const ok=!q.fail;$('#info').innerHTML=ok?`🏢 Bangunan <b>${q.n} lantai</b> bertahan dari gempa kekuatan ${q.pow}!`:`💥 Bangunan <b>roboh</b>! Coba alas lebar, penguat silang, atau peredam karet.`;
        api.rec(`${q.n} lantai, alas ${wide?'lebar':'sempit'}${brace?', penguat':''}${damp?', peredam':''}, gempa ${q.pow} → ${ok?'bertahan':'roboh'}`);api.done(0);if(ok&&q.n>=3&&q.pow>=7)api.done(1);if(ok&&q.n>=6&&q.pow>=7){api.done(2);sfx('win')}else sfx(ok?'ok':'no');q=null}}
    x.fillStyle='#e9f4ff';x.fillRect(0,0,W,H);x.fillStyle='#8a6d4f';x.fillRect(0,GY,W,H-GY);
    x.fillStyle='#b0b8c4';x.fillRect(250+g,GY-14,400,14);if(damp){x.fillStyle='#333';for(let i=0;i<4;i++)x.fillRect(300+i*90+g,GY-24,30,10)}
    const bw=wide?190:100,base=GY-(damp?24:14),N=q?q.n:n;
    for(let f=0;f<N;f++){const off=g+sway*(f+1)/N;const cx=450+off;let y=base-(f+1)*FH,rot=0,dx=0;
      if(q&&q.fall>0){const k=Math.min(1,q.fall*1.2);rot=k*(f%2?.6:-.5)*(f+1)/N;dx=k*(f-N/2)*20;y=y+k*(f*FH*.9)}
      x.save();x.translate(cx+dx,y+FH/2);x.rotate(rot);x.fillStyle=['#ffb46b','#ff8f8f','#8fc9ff','#9fe0a6','#d4b0ff','#ffe08a'][f%6];x.fillRect(-bw/2,-FH/2,bw,FH-4);x.fillStyle='#23304a';x.fillRect(-bw/2,FH/2-6,bw,4);
      x.fillStyle='#e8f6ff';for(let w=-bw/2+12;w<bw/2-14;w+=30)x.fillRect(w,-FH/2+8,18,18);
      if(brace){x.strokeStyle='#555';x.lineWidth=3;x.beginPath();x.moveTo(-bw/2,-FH/2);x.lineTo(bw/2,FH/2-6);x.moveTo(bw/2,-FH/2);x.lineTo(-bw/2,FH/2-6);x.stroke()}x.restore()}
    const s=stress();x.fillStyle='#23304a';x.font='bold 15px sans-serif';x.textAlign='left';x.fillText('Kekuatan bangunan:',20,30);x.fillStyle='#fff';x.fillRect(20,40,200,16);x.fillStyle=s>4.2?'#ff5a5f':s>3?'#ffc93c':'#1fa95b';x.fillRect(20,40,Math.max(10,200*(1-Math.min(1,s/8))),16);
    x.fillStyle='#23304a';x.fillText(s>4.2?'akan roboh 😟':'kuat 💪',230,53)});
}

// =====================================================================
const E=(o)=>o;
return [
E({id:'campur',ic:'🎨',n:'Campur Warna',tag:'Seni Rupa · warna primer & sekunder',cat:'cahaya',lab:labCampur,
 q:'Bagaimana tiga warna saja bisa membuat banyak warna baru?',
 tebak:{q:'Cat merah dicampur dengan cat kuning akan menjadi warna…',o:['Ungu','Oranye','Hijau'],a:1},
 m:['Buat warna oranye','Buat warna hijau','Buat warna ungu'],
 why:`<p><b>Merah, kuning, dan biru</b> disebut <b>warna primer</b>. Warna primer tidak bisa dibuat dari campuran warna lain.</p><p>Kalau dua warna primer dicampur dengan jumlah yang sama, terbentuk <b>warna sekunder</b>: merah + kuning = <b>oranye</b>, kuning + biru = <b>hijau</b>, merah + biru = <b>ungu</b>.</p><p>Kalau salah satu lebih banyak, warnanya condong ke warna itu. Menambah putih membuat warna lebih <b>muda</b>, dan mencampur ketiganya menghasilkan <b>cokelat</b>.</p>`,
 life:'Pelukis hanya membawa sedikit warna cat, lalu mencampurnya di palet. Printer di rumah juga membuat semua warna gambar dari beberapa tinta saja.',
 quiz:[{q:'Manakah yang termasuk warna primer?',o:['Merah, kuning, biru','Oranye, hijau, ungu','Hitam, putih, abu-abu'],a:0},{q:'Kuning dicampur biru menjadi…',o:['Hijau','Oranye','Cokelat'],a:0},{q:'Apa yang terjadi jika warna merah ditambah putih?',o:['Menjadi merah muda','Menjadi hitam','Menjadi biru'],a:0}],
 rumah:{alat:['Cat air atau pewarna makanan merah, kuning, biru','3–6 gelas bening berisi air','Kertas tisu dapur'],langkah:['Teteskan satu warna primer ke masing-masing gelas air.','Tuang sedikit air merah dan kuning ke gelas kosong. Warna apa yang muncul?','Coba juga kuning + biru dan merah + biru.','Bonus: gulung tisu, celupkan ujungnya ke dua gelas warna berbeda, lalu lihat warnanya merambat dan bercampur!'],aman:'Pakai celemek atau baju lama karena pewarna bisa menempel.'}}),
E({id:'bayangan',ic:'🔦',n:'Teater Bayangan',tag:'Cahaya · bayangan',cat:'cahaya',lab:labBayangan,
 q:'Bagaimana bayangan terbentuk, dan kenapa ukurannya bisa berubah?',
 tebak:{q:'Kalau benda didekatkan ke senter, bayangannya di dinding akan…',o:['Makin kecil','Makin besar','Tidak berubah'],a:1},
 m:['Buat bayangan raksasa','Buat bayangan kecil','Coba ketiga bahan benda'],
 why:`<p>Cahaya merambat <b>lurus</b>. Saat cahaya terhalang benda yang tidak tembus cahaya, di belakangnya terbentuk daerah gelap yang disebut <b>bayangan</b>.</p><p>Benda yang <b>dekat dengan senter</b> menghalangi lebih banyak cahaya, sehingga bayangannya <b>besar</b>. Benda yang dekat dinding bayangannya hampir sama besar dengan bendanya.</p><p>Benda <b>tembus cahaya</b> seperti kertas minyak membuat bayangan samar. Benda <b>bening</b> seperti kaca hampir tidak membuat bayangan.</p>`,
 life:'Wayang kulit adalah pertunjukan bayangan khas Indonesia! Dalang menggerakkan wayang di antara lampu dan kelir (layar). Bayangan tubuhmu juga lebih panjang pada pagi dan sore hari.',
 quiz:[{q:'Bayangan terbentuk karena…',o:['Cahaya terhalang benda','Benda mengeluarkan warna hitam','Dinding menyerap benda'],a:0},{q:'Supaya bayangan wayang tampak besar, wayang harus…',o:['Didekatkan ke lampu','Dijauhkan dari lampu','Dicat hitam'],a:0},{q:'Benda manakah yang hampir tidak membuat bayangan?',o:['Kaca bening','Kardus','Buku'],a:0}],
 rumah:{alat:['Senter','Dinding polos atau kain putih','Kardus, gunting, dan sedotan untuk tangkai'],langkah:['Gambar dan gunting bentuk hewan dari kardus (minta bantuan orang dewasa).','Tempel sedotan sebagai tangkai.','Matikan lampu kamar, nyalakan senter ke arah dinding.','Gerakkan wayangmu mendekat dan menjauh dari senter. Buat cerita pendek!'],aman:'Gunting dipakai bersama orang dewasa. Jangan arahkan senter ke mata.'}}),
E({id:'kubis',ic:'🧪',n:'Ramuan Kubis Ungu',tag:'Asam & basa',cat:'kimia',lab:labKubis,
 q:'Bisakah air kubis ungu menjadi detektif yang membongkar sifat bahan di dapur?',
 tebak:{q:'Air kubis ungu diberi air jeruk lemon. Warnanya akan menjadi…',o:['Tetap ungu','Hitam pekat','Merah muda'],a:2},
 m:['Ubah warna menjadi merah muda','Ubah warna menjadi biru atau hijau','Uji 6 bahan berbeda'],
 why:`<p>Air rebusan kubis ungu mengandung zat warna yang bisa <b>berubah warna</b>. Zat seperti ini disebut <b>indikator</b>.</p><p>Bahan yang <b>asam</b>, seperti jeruk lemon dan cuka, membuat air kubis menjadi <b>merah muda atau merah</b>. Bahan yang <b>basa</b>, seperti sabun dan soda kue, membuatnya menjadi <b>biru atau hijau</b>. Air biasa bersifat <b>netral</b>, warnanya tetap ungu.</p><p>Bahan asam biasanya terasa masam. Bahan basa biasanya terasa licin seperti sabun (tapi jangan dicicipi!).</p>`,
 life:'Bunga kembang sepatu dan bunga telang (biru) juga bisa menjadi indikator. Es teh telang berubah warna jadi ungu ketika diberi perasan jeruk nipis!',
 quiz:[{q:'Air jeruk lemon termasuk bahan yang…',o:['Asam','Basa','Netral'],a:0},{q:'Air kubis ungu diberi sabun akan berwarna…',o:['Hijau kebiruan','Merah muda','Tetap ungu'],a:0},{q:'Zat yang bisa berubah warna untuk menunjukkan asam atau basa disebut…',o:['Indikator','Magnet','Konduktor'],a:0}],
 rumah:{alat:['Beberapa lembar kubis ungu','Air panas (dituang orang dewasa)','Saringan dan beberapa gelas bening','Cuka, jeruk nipis, sabun cair, soda kue'],langkah:['Minta orang dewasa merendam potongan kubis ungu di air panas selama 10 menit.','Saring airnya sampai berwarna ungu.','Tuang air kubis ke beberapa gelas.','Tambahkan bahan berbeda ke setiap gelas dan catat perubahan warnanya!'],aman:'Air panas hanya untuk orang dewasa. Jangan mencicipi hasil percobaan.'}}),
E({id:'statis',ic:'🎈',n:'Balon Listrik Statis',tag:'Listrik statis',cat:'energi',lab:labStatis,
 q:'Bagaimana balon bisa menarik kertas tanpa lem dan tanpa magnet?',
 tebak:{q:'Balon yang digosok ke rambut lalu didekatkan ke sobekan kertas akan…',o:['Menarik kertas','Mendorong kertas jauh','Tidak terjadi apa-apa'],a:0},
 m:['Isi muatan balon sampai penuh','Angkat 10 sobekan kertas','Belokkan aliran air'],
 why:`<p>Semua benda tersusun dari butiran sangat kecil yang membawa <b>muatan listrik</b>. Saat balon digosok ke rambut, sebagian muatan negatif berpindah dari rambut ke balon.</p><p>Balon yang bermuatan bisa <b>menarik</b> benda ringan seperti sobekan kertas, bahkan aliran air! Ini disebut <b>listrik statis</b>, karena listriknya diam di permukaan balon.</p><p>Rambut juga ikut berdiri karena setiap helai bermuatan sama dan saling menolak.</p>`,
 life:'Kadang kita merasa "tersetrum" kecil saat menyentuh gagang pintu atau melepas baju hangat. Petir adalah listrik statis raksasa dari awan!',
 quiz:[{q:'Balon yang digosok ke rambut menjadi…',o:['Bermuatan listrik statis','Lebih berat','Panas sekali'],a:0},{q:'Benda apa yang bisa ditarik balon bermuatan?',o:['Sobekan kertas kecil','Batu besar','Meja kayu'],a:0},{q:'Contoh listrik statis raksasa di alam adalah…',o:['Petir','Pelangi','Angin'],a:0}],
 rumah:{alat:['Balon','Rambut yang kering','Sobekan kertas kecil','Keran air'],langkah:['Tiup dan ikat balon.','Gosok balon ke rambut selama 10 detik.','Dekatkan balon ke sobekan kertas. Lihat kertasnya melompat!','Nyalakan keran dengan aliran kecil, lalu dekatkan balon (jangan sampai basah).'],aman:'Jauhkan balon kempis dari adik kecil karena bisa tertelan.'}}),
E({id:'pesawat',ic:'✈️',n:'Pesawat Kertas',tag:'Gaya angkat · udara',cat:'energi',lab:labPesawat,
 q:'Kenapa ada pesawat kertas yang terbang jauh, tapi ada juga yang langsung jatuh?',
 tebak:{q:'Satu klip kertas di hidung pesawat membuat pesawat…',o:['Langsung jatuh','Terbang lebih stabil','Tidak ada bedanya'],a:1},
 m:['Terbangkan pesawat','Terbang lebih dari 10 meter','Terbang lebih dari 15 meter'],
 why:`<p>Saat pesawat meluncur, udara mengalir di bawah sayap dan mendorongnya ke atas. Dorongan ini disebut <b>gaya angkat</b>. Sayap yang cukup lebar menghasilkan gaya angkat yang baik.</p><p>Udara juga menahan pesawat. Ini disebut <b>hambatan udara</b>.</p><p>Pesawat perlu <b>seimbang</b>. Tanpa beban di hidung, pesawat naik-turun lalu jatuh. Beban terlalu berat membuatnya menukik. Satu klip membuat titik beratnya pas!</p>`,
 life:'Pesawat sungguhan juga dirancang dengan sangat seimbang. Burung mengatur bentuk sayapnya untuk melayang jauh tanpa banyak mengepak.',
 quiz:[{q:'Dorongan udara ke atas pada sayap disebut…',o:['Gaya angkat','Gaya gesek','Gaya magnet'],a:0},{q:'Pesawat kertas tanpa beban di hidung biasanya…',o:['Naik-turun lalu jatuh','Terbang paling jauh','Terbang mundur'],a:0},{q:'Udara yang menahan gerak pesawat disebut…',o:['Hambatan udara','Listrik statis','Gravitasi'],a:0}],
 rumah:{alat:['Kertas HVS','Klip kertas','Meteran atau langkah kaki'],langkah:['Lipat pesawat kertas sederhana bersama orang dewasa.','Lempar 3 kali dan ukur jaraknya dengan langkah kaki.','Pasang 1 klip di hidung pesawat, lempar lagi 3 kali.','Coba ubah lebar sayapnya. Rancangan mana yang paling jauh?'],aman:'Jangan lempar pesawat ke arah wajah orang.'}}),
E({id:'parasut',ic:'🪂',n:'Parasut Telur',tag:'Hambatan udara · gravitasi',cat:'energi',lab:labParasut,
 q:'Bisakah sebuah parasut menyelamatkan telur yang dijatuhkan dari tempat tinggi?',
 tebak:{q:'Parasut yang lebih besar membuat telur jatuh…',o:['Lebih cepat','Lebih lambat','Sama saja'],a:1},
 m:['Jatuhkan telur','Selamatkan telur','Telur selamat dari lantai 3 dan melayang lebih dari 3 detik'],
 why:`<p>Semua benda jatuh ke bawah karena ditarik <b>gravitasi</b> bumi. Makin lama jatuh, makin cepat lajunya.</p><p>Parasut menangkap banyak udara. Udara mendorong balik ke atas, disebut <b>hambatan udara</b>. Makin besar parasutnya, makin besar hambatan udaranya, sehingga benda jatuh <b>lebih lambat</b>.</p><p>Telur yang mendarat pelan tidak pecah!</p>`,
 life:'Penerjun payung memakai parasut besar supaya mendarat dengan aman. Biji tumbuhan dandelion punya "parasut" kecil sehingga bisa terbang jauh terbawa angin.',
 quiz:[{q:'Benda jatuh ke bawah karena…',o:['Gravitasi bumi','Hambatan udara','Angin'],a:0},{q:'Parasut memperlambat jatuhnya benda karena…',o:['Menangkap udara','Membuat benda lebih berat','Menarik benda ke samping'],a:0},{q:'Tumbuhan yang bijinya punya "parasut" alami adalah…',o:['Dandelion','Kelapa','Jagung'],a:0}],
 rumah:{alat:['Kantong plastik','Benang','Selotip','Gelas plastik kecil','Telur rebus atau bola pingpong'],langkah:['Gunting kantong plastik menjadi persegi (bersama orang dewasa).','Ikat 4 benang di setiap sudut, lalu sambungkan ke gelas plastik.','Masukkan telur rebus ke dalam gelas.','Jatuhkan dari tangga yang aman bersama orang dewasa. Bandingkan dengan parasut yang lebih kecil!'],aman:'Jatuhkan dari tempat yang aman, jangan dari jendela atau balkon.'}}),
E({id:'jungkat',ic:'⚖️',n:'Jungkat-Jungkit',tag:'Tuas · keseimbangan',cat:'energi',lab:labJungkat,
 q:'Bagaimana tikus kecil bisa mengangkat anjing yang lebih berat?',
 tebak:{q:'Hewan yang ringan bisa mengangkat hewan berat di jungkat-jungkit jika…',o:['Duduk lebih jauh dari tengah','Duduk tepat di tengah','Tidak mungkin bisa'],a:0},
 m:['Buat papan seimbang','Seimbangkan hewan yang beratnya berbeda','Seimbangkan 3 hewan atau lebih'],
 why:`<p>Jungkat-jungkit adalah contoh <b>tuas</b>. Tuas punya <b>titik tumpu</b> di tengah.</p><p>Yang membuat papan miring bukan hanya berat hewan, tapi juga <b>jaraknya dari titik tumpu</b>. Berat 1 kg di jarak 3 sama kuatnya dengan berat 3 kg di jarak 1!</p><p>Karena itu benda ringan yang jauh dari titik tumpu bisa mengangkat benda berat yang dekat.</p>`,
 life:'Linggis, gunting, pembuka tutup botol, dan gerobak dorong semuanya memakai tuas supaya pekerjaan berat terasa ringan.',
 quiz:[{q:'Bagian tengah jungkat-jungkit tempat papan bertumpu disebut…',o:['Titik tumpu','Titik beban','Titik akhir'],a:0},{q:'Kakak lebih berat dari adik. Supaya seimbang, kakak harus duduk…',o:['Lebih dekat ke tengah','Lebih jauh dari tengah','Di ujung yang sama dengan adik'],a:0},{q:'Alat manakah yang memakai prinsip tuas?',o:['Gunting','Gelas','Bantal'],a:0}],
 rumah:{alat:['Penggaris 30 cm','Pensil bulat sebagai titik tumpu','Koin-koin yang sama'],langkah:['Taruh penggaris di atas pensil sehingga seimbang.','Letakkan 1 koin di ujung kiri dan 2 koin di sisi kanan.','Geser 2 koin itu mendekat ke pensil sampai penggaris seimbang.','Ukur jaraknya. Apa yang kamu temukan?'],aman:'Simpan koin setelah selesai, jauhkan dari adik kecil.'}}),
E({id:'telepon',ic:'🥫',n:'Telepon Kaleng',tag:'Bunyi merambat',cat:'cahaya',lab:labTelepon,
 q:'Bisakah suara berjalan lewat seutas tali?',
 tebak:{q:'Kalau tali telepon kaleng dibiarkan kendur, suaranya…',o:['Makin keras','Sama saja','Tidak terdengar'],a:2},
 m:['Kirim pesan','Coba dengan tali kendur','Buat suara sangat jelas'],
 why:`<p>Bunyi adalah <b>getaran</b>. Saat kita berbicara ke dalam kaleng, dasar kaleng ikut bergetar, lalu getarannya merambat lewat tali ke kaleng teman.</p><p>Bunyi bisa merambat lewat <b>benda padat</b> seperti tali, bahkan lebih baik daripada lewat udara. Tali harus <b>kencang</b>, karena tali yang kendur tidak bisa meneruskan getaran.</p><p>Tali yang kaku seperti kawat meneruskan getaran lebih baik, dan tali yang lebih pendek membuat suara lebih jelas.</p>`,
 life:'Saat menempelkan telinga di meja lalu temanmu mengetuk ujung meja, suaranya terdengar sangat jelas. Bunyi kereta juga terdengar lewat rel sebelum keretanya terlihat.',
 quiz:[{q:'Bunyi pada telepon kaleng merambat lewat…',o:['Tali yang bergetar','Cahaya','Angin di luar'],a:0},{q:'Supaya suara terdengar jelas, tali harus…',o:['Kencang','Kendur','Basah'],a:0},{q:'Bunyi bisa merambat melalui…',o:['Benda padat, cair, dan gas','Hanya udara','Hanya air'],a:0}],
 rumah:{alat:['2 gelas plastik atau kaleng bekas (tepi tidak tajam)','Benang panjang 3–5 meter','Paku kecil atau tusuk gigi (dipakai orang dewasa)'],langkah:['Minta orang dewasa melubangi dasar kedua gelas.','Masukkan ujung benang ke lubang dan ikat di dalam gelas.','Kamu dan temanmu berdiri berjauhan sampai benang kencang.','Bergantian berbicara dan mendengarkan. Coba juga dengan benang kendur!'],aman:'Pastikan tepi kaleng tidak tajam. Melubangi dilakukan orang dewasa.'}}),
E({id:'es',ic:'🧊',n:'Lomba Es Mencair',tag:'Perubahan wujud',cat:'kimia',lab:labEs,
 q:'Apa yang membuat es batu lebih cepat mencair?',
 tebak:{q:'Es batu yang ditaburi garam akan mencair…',o:['Lebih lambat','Sama saja','Lebih cepat'],a:2},
 m:['Mulai lomba','Temukan taburan yang paling cepat','Adakan lomba di bawah matahari'],
 why:`<p>Es adalah air yang <b>membeku</b>. Saat mendapat panas, es <b>mencair</b> menjadi air. Perubahan ini disebut <b>perubahan wujud</b>, dari padat menjadi cair.</p><p><b>Garam</b> membuat es lebih mudah mencair walaupun suhunya masih dingin. Gula juga bisa, tapi tidak sekuat garam.</p><p>Di bawah sinar <b>matahari</b>, es mendapat lebih banyak panas sehingga lebih cepat mencair. Pasir yang gelap juga menyerap panas matahari.</p>`,
 life:'Penjual es puter tradisional mengaduk adonan di dalam tabung yang dikelilingi es dan garam, supaya adonannya cepat membeku. Di negara bersalju, jalanan ditaburi garam agar esnya mencair.',
 quiz:[{q:'Es berubah menjadi air disebut…',o:['Mencair','Membeku','Menguap'],a:0},{q:'Taburan apa yang membuat es paling cepat mencair?',o:['Garam','Tidak ada','Pasir'],a:0},{q:'Es di bawah matahari mencair lebih cepat karena…',o:['Mendapat lebih banyak panas','Matahari meniupnya','Es takut panas'],a:0}],
 rumah:{alat:['4 es batu yang sama besar','4 piring kecil','Garam, gula, pasir','Jam atau stopwatch'],langkah:['Letakkan satu es batu di setiap piring.','Taburi es dengan garam, gula, pasir, dan satu tanpa taburan.','Catat waktunya. Es mana yang lebih dulu habis?','Ulangi di bawah sinar matahari dan bandingkan!'],aman:'Jangan memakan es yang dipakai untuk percobaan.'}}),
E({id:'larut',ic:'🥄',n:'Larut atau Tidak?',tag:'Campuran & larutan',cat:'kimia',lab:labLarut,
 q:'Ke mana perginya gula saat diaduk di dalam air?',
 tebak:{q:'Gula paling cepat larut di dalam air yang…',o:['Dingin','Hangat','Sama saja'],a:1},
 m:['Larutkan gula sampai habis','Temukan 2 bahan yang tidak larut','Bandingkan air dingin dan hangat'],
 why:`<p>Saat diaduk, butiran gula dan garam terpecah menjadi bagian yang sangat kecil dan menyebar di antara air sampai <b>tidak terlihat lagi</b>. Ini disebut <b>larut</b>, dan campurannya disebut <b>larutan</b>. Gulanya masih ada, buktinya airnya terasa manis!</p><p>Pasir dan minyak <b>tidak larut</b>. Pasir tenggelam ke dasar, minyak mengapung di atas. Tepung membuat air keruh lalu lama-lama mengendap.</p><p>Air <b>hangat</b> dan <b>mengaduk</b> membuat bahan lebih cepat larut.</p>`,
 life:'Saat membuat teh manis, gula lebih cepat larut di teh yang masih hangat. Minyak yang tumpah di laut juga tidak larut dan mengapung, sehingga berbahaya bagi hewan laut.',
 quiz:[{q:'Bahan manakah yang larut di dalam air?',o:['Garam','Pasir','Minyak goreng'],a:0},{q:'Minyak goreng dimasukkan ke air akan…',o:['Mengapung di atas','Larut','Menjadi gula'],a:0},{q:'Cara membuat gula lebih cepat larut adalah…',o:['Memakai air hangat dan diaduk','Memakai air es tanpa diaduk','Menambah pasir'],a:0}],
 rumah:{alat:['4 gelas bening berisi air','Gula, garam, pasir, minyak goreng','Sendok'],langkah:['Masukkan satu sendok bahan ke setiap gelas.','Aduk masing-masing 10 kali.','Amati: bahan mana yang hilang dan mana yang masih terlihat?','Bonus: bandingkan gula di air dingin dan air hangat (dituang orang dewasa).'],aman:'Air hangat dituang oleh orang dewasa. Jangan meminum hasil percobaan.'}}),
E({id:'menara',ic:'🌈',n:'Menara Cairan',tag:'Massa jenis',cat:'kimia',lab:labMenara,
 q:'Bisakah cairan-cairan dapur ditumpuk menjadi menara pelangi?',
 tebak:{q:'Minyak goreng dituang ke dalam gelas berisi air. Minyak akan…',o:['Mengapung di atas air','Tenggelam ke dasar','Larut dan hilang'],a:0},
 m:['Tuang 3 cairan','Buat menara 5 lapis','Jatuhkan 3 benda ke menara'],
 why:`<p>Setiap cairan punya berat yang berbeda untuk ukuran yang sama. Ini disebut <b>massa jenis</b>.</p><p>Cairan yang <b>lebih berat</b>, seperti madu dan sirup, turun ke bawah. Cairan yang <b>lebih ringan</b>, seperti minyak, naik ke atas. Karena itu cairannya bertumpuk menjadi lapisan-lapisan.</p><p>Benda yang dijatuhkan akan berhenti di atas lapisan cairan yang lebih berat darinya.</p>`,
 life:'Saat memasak sayur bersantan, minyak sering terlihat mengapung di permukaan. Itu karena minyak lebih ringan daripada air.',
 quiz:[{q:'Cairan apa yang berada paling bawah di menara cairan?',o:['Madu','Minyak','Air'],a:0},{q:'Minyak berada di atas air karena minyak…',o:['Lebih ringan daripada air','Lebih berat daripada air','Berwarna kuning'],a:0},{q:'Koin dijatuhkan ke menara cairan akan…',o:['Tenggelam sampai dasar','Mengapung di atas minyak','Berhenti di tengah udara'],a:0}],
 rumah:{alat:['Gelas tinggi bening','Madu atau sirup kental, sabun cuci piring, air berwarna, minyak goreng','Benda kecil: koin, anggur, tutup botol'],langkah:['Tuang madu pelan-pelan ke dasar gelas.','Tuang sabun cuci piring lewat dinding gelas dengan pelan.','Lanjutkan dengan air berwarna lalu minyak goreng.','Jatuhkan benda kecil satu per satu dan lihat di mana benda itu berhenti!'],aman:'Jangan meminum campuran cairan. Buang setelah selesai.'}}),
E({id:'bunga',ic:'🌸',n:'Bunga Berubah Warna',tag:'IPAS · tumbuhan menyerap air',cat:'hidup',lab:labBunga,
 q:'Bagaimana air bisa naik dari batang sampai ke kelopak bunga?',
 tebak:{q:'Bunga putih ditaruh di air berpewarna biru. Besok kelopaknya akan…',o:['Tetap putih','Menjadi kebiruan','Layu dan rontok'],a:1},
 m:['Ubah warna bunga putih','Buat bunga dua warna','Bandingkan dengan air tanpa pewarna'],
 why:`<p>Tumbuhan menyerap air dari bawah. Di dalam batang ada <b>saluran-saluran kecil</b> seperti sedotan yang membawa air naik ke daun dan bunga.</p><p>Air berpewarna ikut naik melalui saluran itu, sehingga kelopak bunga putih perlahan berubah warna.</p><p>Kalau batangnya dibelah dua dan setiap belahan dicelupkan ke warna berbeda, setiap sisi kelopak mendapat warna yang berbeda!</p>`,
 life:'Itulah sebabnya tanaman perlu disiram pada bagian tanah dekat akarnya. Bunga di vas tetap segar lebih lama kalau airnya diganti setiap hari.',
 quiz:[{q:'Air naik ke bunga melalui…',o:['Saluran kecil di batang','Kelopak bunga','Udara di sekitarnya'],a:0},{q:'Bunga di air tanpa pewarna setelah 24 jam akan…',o:['Tetap putih','Menjadi merah','Menjadi biru'],a:0},{q:'Bagian tumbuhan yang menyerap air dari tanah adalah…',o:['Akar','Bunga','Buah'],a:0}],
 rumah:{alat:['Bunga putih (krisan atau mawar putih) atau daun seledri','Gelas berisi air','Pewarna makanan'],langkah:['Teteskan banyak pewarna makanan ke dalam gelas air.','Minta orang dewasa memotong ujung batang bunga miring.','Celupkan bunga ke air berpewarna.','Amati setiap beberapa jam selama satu hari. Gambar perubahannya!'],aman:'Pisau atau gunting dipakai oleh orang dewasa.'}}),
E({id:'siklus',ic:'🐛',n:'Siklus Hidup Hewan',tag:'IPAS Bab 2 · Siklus makhluk hidup',cat:'hidup',lab:labSiklus,
 q:'Apakah semua hewan sejak lahir sudah mirip dengan induknya?',
 tebak:{q:'Hewan manakah yang bentuk bayinya sangat berbeda dengan induknya?',o:['Kucing','Ayam','Kupu-kupu dan katak'],a:2},
 m:['Urutkan siklus kupu-kupu','Urutkan siklus katak','Urutkan siklus ayam'],
 why:`<p>Setiap makhluk hidup mengalami <b>siklus hidup</b>: lahir atau menetas, tumbuh, menjadi dewasa, lalu berkembang biak. Siklusnya berulang terus.</p><p>Kupu-kupu dan katak mengalami <b>metamorfosis</b>, yaitu perubahan bentuk yang sangat besar. Ulat berubah menjadi kupu-kupu di dalam kepompong. Berudu yang hidup di air dan berekor berubah menjadi katak berkaki.</p><p>Ayam tidak bermetamorfosis. Anak ayam sudah mirip induknya, hanya lebih kecil.</p>`,
 life:'Kamu bisa melihat berudu di kolam atau sawah saat musim hujan. Ulat di daun jeruk atau tanaman di halaman nantinya bisa menjadi kupu-kupu.',
 quiz:[{q:'Perubahan bentuk besar pada kupu-kupu disebut…',o:['Metamorfosis','Fotosintesis','Penguapan'],a:0},{q:'Tahap sebelum menjadi kupu-kupu adalah…',o:['Kepompong','Berudu','Anak ayam'],a:0},{q:'Berudu hidup di…',o:['Air','Pohon','Gurun'],a:0}],
 rumah:{alat:['Kertas dan pensil warna','Bila ada: wadah, daun segar, dan seekor ulat dari kebun'],langkah:['Gambar siklus hidup kupu-kupu dalam bentuk lingkaran dengan tanda panah.','Bila menemukan ulat, taruh di wadah berventilasi dengan daun dari tanaman tempat ia ditemukan.','Ganti daunnya setiap hari dan amati perubahannya.','Lepaskan kupu-kupunya kembali ke alam!'],aman:'Jangan pegang ulat berbulu, bisa membuat gatal. Selalu cuci tangan.'}}),
E({id:'rantai',ic:'🌾',n:'Rantai Makanan Sawah',tag:'IPAS Bab 3 · Hidup bersama alam',cat:'hidup',lab:labRantai,
 q:'Apa yang terjadi di sawah kalau satu jenis hewan menghilang?',
 tebak:{q:'Kalau semua ular di sawah ditangkap, jumlah tikus akan…',o:['Berkurang','Bertambah banyak','Tetap sama'],a:1},
 m:['Susun rantai makanan','Lihat sawah tanpa ular','Kembalikan keseimbangan sawah'],
 why:`<p>Di sawah, <b>padi</b> dimakan <b>tikus</b>, tikus dimakan <b>ular</b>, dan ular dimakan <b>elang</b>. Urutan makan dan dimakan ini disebut <b>rantai makanan</b>.</p><p>Setiap makhluk hidup penting. Kalau ular hilang, tidak ada yang memangsa tikus. Tikus berkembang biak sangat cepat dan menghabiskan padi, sehingga petani <b>gagal panen</b>.</p><p>Saat semua makhluk hidup ada dalam jumlah yang pas, alam menjadi <b>seimbang</b>.</p>`,
 life:'Beberapa petani memelihara burung hantu untuk mengendalikan tikus di sawah secara alami, tanpa racun.',
 quiz:[{q:'Dalam rantai makanan sawah, tikus memakan…',o:['Padi','Ular','Elang'],a:0},{q:'Jika ular hilang dari sawah, padi akan…',o:['Habis dimakan tikus','Tumbuh lebih subur','Berubah menjadi jagung'],a:0},{q:'Hewan yang membantu petani mengendalikan tikus secara alami adalah…',o:['Burung hantu','Belalang','Siput'],a:0}],
 rumah:{alat:['Kertas, gunting, dan pensil warna','Benang atau tali'],langkah:['Gambar padi, tikus, ular, dan elang di kertas terpisah.','Gunting dan susun sesuai urutan makan dan dimakan.','Hubungkan gambar dengan tali atau panah.','Pikirkan rantai makanan lain di sekitar rumah, misalnya daun → ulat → burung.'],aman:'Gunting dipakai dengan hati-hati bersama orang dewasa.'}}),
E({id:'bulan',ic:'🌙',n:'Fase Bulan',tag:'Bumi & antariksa',cat:'bumi',lab:labBulan,
 q:'Kenapa bentuk bulan di langit berubah-ubah setiap malam?',
 tebak:{q:'Bentuk bulan terlihat berubah-ubah karena…',o:['Bulan tertutup awan','Bagian bulan yang terkena cahaya matahari terlihat berbeda','Bulan mengecil dan membesar'],a:1},
 m:['Temukan bulan purnama','Temukan bulan baru','Temukan bulan separuh'],
 why:`<p>Bulan tidak bersinar sendiri. Bulan <b>memantulkan cahaya matahari</b>. Setengah bagian bulan selalu terkena cahaya matahari.</p><p>Bulan berputar <b>mengelilingi bumi</b> sekitar 29 hari. Karena posisinya berubah, bagian terang yang bisa kita lihat dari bumi juga berubah: dari <b>bulan baru</b>, sabit, separuh, cembung, sampai <b>purnama</b>, lalu kembali lagi.</p><p>Perubahan bentuk ini disebut <b>fase bulan</b>.</p>`,
 life:'Kalender Hijriah memakai fase bulan. Awal bulan Ramadan ditentukan dengan melihat hilal, yaitu bulan sabit yang sangat tipis!',
 quiz:[{q:'Bulan bisa terlihat terang karena…',o:['Memantulkan cahaya matahari','Punya lampu sendiri','Terbuat dari api'],a:0},{q:'Saat purnama, bulan terlihat…',o:['Bulat penuh','Tidak terlihat','Seperti huruf C'],a:0},{q:'Bulan mengelilingi bumi sekali dalam waktu sekitar…',o:['29 hari','1 hari','1 tahun'],a:0}],
 rumah:{alat:['Lampu meja tanpa kap (sebagai matahari)','Bola kecil atau jeruk ditusuk pensil (sebagai bulan)','Ruangan gelap'],langkah:['Nyalakan lampu di satu sisi ruangan dan matikan lampu lain.','Pegang bola di depan wajahmu dengan tangan lurus. Kepalamu adalah bumi.','Berputarlah pelan-pelan di tempat sambil terus melihat bola.','Lihat bagian terang bola berubah seperti fase bulan! Bonus: amati bulan sungguhan setiap malam selama seminggu.'],aman:'Jangan menyentuh lampu yang panas.'}}),
E({id:'planet',ic:'🪐',n:'Berat di Planet Lain',tag:'Gravitasi · tata surya',cat:'bumi',lab:labPlanet,
 q:'Apakah berat badanmu sama kalau kamu pergi ke planet lain?',
 tebak:{q:'Di Bulan, lompatanmu akan…',o:['Lebih rendah','Sama saja','Jauh lebih tinggi'],a:2},
 m:['Kunjungi 3 planet','Melompat di Bulan','Kunjungi Jupiter'],
 why:`<p>Planet dan bulan menarik benda di permukaannya. Tarikan ini disebut <b>gravitasi</b>. Makin besar tarikannya, makin berat kita terasa.</p><p>Bulan kecil sehingga gravitasinya lemah. Di sana berat kita hanya sekitar <b>seperenam</b> berat di Bumi dan lompatan kita sangat tinggi! Jupiter sangat besar sehingga gravitasinya kuat, berat kita lebih dari dua kali lipat.</p><p>Tubuh kita sendiri tidak berubah, yang berubah hanya kuatnya tarikan.</p>`,
 life:'Astronot yang berjalan di Bulan terlihat melompat-lompat seperti kanguru karena gravitasinya lemah. Di luar angkasa jauh dari planet, mereka bahkan melayang!',
 quiz:[{q:'Tarikan planet terhadap benda disebut…',o:['Gravitasi','Magnet','Gesekan'],a:0},{q:'Di tempat manakah kamu merasa paling ringan?',o:['Bulan','Bumi','Jupiter'],a:0},{q:'Jupiter membuat kita terasa lebih berat karena…',o:['Gravitasinya kuat','Udaranya dingin','Warnanya oranye'],a:0}],
 rumah:{alat:['Timbangan badan','Kertas dan pensil','Kalkulator (dibantu orang dewasa)'],langkah:['Timbang berat badanmu.','Hitung beratmu di Bulan: berat badan dibagi 6.','Hitung beratmu di Jupiter: berat badan dikali 2,5.','Gambar dirimu sedang melompat di Bulan!'],aman:'Minta bantuan orang dewasa untuk menghitung.'}}),
E({id:'surya',ic:'☀️',n:'Panel Surya',tag:'IPAS Bab 4 · Energi matahari',cat:'energi',lab:labSurya,
 q:'Bisakah cahaya matahari diubah menjadi listrik?',
 tebak:{q:'Panel surya menghasilkan listrik paling banyak saat…',o:['Malam hari','Menghadap tepat ke matahari','Cuaca mendung'],a:1},
 m:['Putar kipas dengan tenaga matahari','Arahkan panel tepat ke matahari','Isi baterai sampai penuh'],
 why:`<p>Matahari adalah <b>sumber energi</b> terbesar bagi bumi. <b>Panel surya</b> bisa mengubah energi cahaya matahari menjadi <b>energi listrik</b>.</p><p>Panel menghasilkan listrik paling banyak ketika menghadap <b>tepat ke arah matahari</b> dan cuacanya cerah. Pada pagi dan sore hari cahayanya lebih lemah, saat mendung cahayanya terhalang awan, dan pada malam hari tidak ada listrik sama sekali.</p><p>Listrik bisa disimpan di <b>baterai</b> untuk dipakai nanti.</p>`,
 life:'Lampu jalan tenaga surya menyimpan listrik di baterai pada siang hari, lalu menyala pada malam hari. Kalkulator kecil juga sering memakai panel surya mini.',
 quiz:[{q:'Panel surya mengubah cahaya matahari menjadi…',o:['Energi listrik','Air','Angin'],a:0},{q:'Kapan panel surya menghasilkan listrik paling sedikit?',o:['Malam hari','Siang yang cerah','Saat menghadap matahari'],a:0},{q:'Supaya listrik dari siang hari bisa dipakai malam hari, listrik disimpan di…',o:['Baterai','Ember','Lemari es'],a:0}],
 rumah:{alat:['Kalkulator bertenaga surya atau lampu taman tenaga surya','Tempat yang terkena matahari'],langkah:['Cari kalkulator atau lampu yang punya panel surya kecil.','Tutup panelnya dengan jari. Apa yang terjadi pada layar atau lampunya?','Arahkan ke matahari, lalu ke tempat teduh. Bandingkan!','Catat kapan panel bekerja paling baik.'],aman:'Jangan menatap langsung ke matahari.'}}),
E({id:'domino',ic:'🎳',n:'Reaksi Berantai Domino',tag:'IPAS Bab 4 · Energi berpindah',cat:'energi',lab:labDomino,
 q:'Bagaimana satu dorongan kecil bisa menjatuhkan banyak domino?',
 tebak:{q:'Bisakah domino kecil menjatuhkan domino yang jauh lebih besar?',o:['Tidak mungkin','Bisa, berantai dari kecil ke besar','Hanya jika ada angin'],a:1},
 m:['Jatuhkan semua domino','Temukan jarak yang terlalu jauh','Jatuhkan domino raksasa'],
 why:`<p>Domino yang berdiri tegak <b>menyimpan energi</b>, karena posisinya tinggi. Saat didorong, domino jatuh dan energinya berubah menjadi <b>energi gerak</b>.</p><p>Domino yang jatuh mendorong domino berikutnya, sehingga energinya <b>berpindah</b> dari satu domino ke domino lain. Ini disebut <b>reaksi berantai</b>.</p><p>Jaraknya harus lebih pendek dari tinggi domino. Kalau terlalu jauh, domino tidak sampai menyentuh temannya dan rantainya berhenti. Setiap domino bisa menjatuhkan domino yang sedikit lebih besar darinya!</p>`,
 life:'Mesin-mesin lucu yang melakukan tugas sederhana dengan banyak langkah berantai juga memakai prinsip ini. Pemain bowling memanfaatkan pin yang saling menjatuhkan.',
 quiz:[{q:'Domino yang berdiri tegak…',o:['Menyimpan energi','Tidak punya energi','Mengeluarkan cahaya'],a:0},{q:'Rantai domino berhenti jika…',o:['Jaraknya terlalu jauh','Dominonya berwarna-warni','Ruangannya terang'],a:0},{q:'Saat domino jatuh, energinya…',o:['Berpindah ke domino berikutnya','Hilang begitu saja','Berubah menjadi air'],a:0}],
 rumah:{alat:['Kartu domino, balok mainan, atau buku-buku tipis'],langkah:['Berdirikan domino berjajar dengan jarak yang sama.','Dorong domino pertama dan lihat reaksinya.','Coba jarak yang lebih jauh. Kapan rantainya berhenti?','Buat jalur berbelok atau domino yang makin besar!'],aman:'Gunakan benda yang ringan supaya tidak menimpa kaki.'}}),
E({id:'saring',ic:'🚰',n:'Penyaring Air',tag:'Lingkungan · air bersih',cat:'bumi',lab:labSaring,
 q:'Bagaimana air keruh bisa menjadi lebih jernih?',
 tebak:{q:'Air sungai yang keruh bisa dibuat lebih jernih dengan…',o:['Diaduk saja','Disaring lewat kerikil, pasir, dan arang','Ditambah gula'],a:1},
 m:['Saring air kotor','Saring dengan 4 lapisan','Buat air paling jernih'],
 why:`<p>Air keruh mengandung kotoran besar dan kecil. <b>Penyaring</b> menahan kotoran itu lapis demi lapis.</p><p><b>Kerikil</b> menahan kotoran besar seperti daun dan ranting. <b>Pasir</b> menahan butiran yang lebih kecil. <b>Arang</b> menyerap warna dan bau. <b>Kapas</b> di paling bawah menahan sisa butiran supaya tidak ikut keluar.</p><p>Walaupun terlihat jernih, air saringan masih bisa mengandung kuman yang tidak terlihat. Air minum harus <b>direbus</b> dulu!</p>`,
 life:'Pengolahan air (PDAM) juga menyaring air sungai berlapis-lapis sebelum dialirkan ke rumah. Menjaga sungai tetap bersih membuat air lebih mudah diolah.',
 quiz:[{q:'Lapisan yang menyerap warna dan bau pada penyaring adalah…',o:['Arang','Kerikil','Kapas'],a:0},{q:'Apakah air hasil saringan langsung aman diminum?',o:['Belum, harus direbus dulu','Ya, langsung aman','Ya, kalau ditambah gula'],a:0},{q:'Kerikil diletakkan di bagian atas penyaring untuk menahan…',o:['Kotoran yang besar','Kuman','Rasa manis'],a:0}],
 rumah:{alat:['Botol plastik bekas yang dipotong (oleh orang dewasa)','Kapas, arang bersih, pasir, kerikil yang sudah dicuci','Air kotor dari tanah dan daun','Gelas bening'],langkah:['Balik potongan atas botol seperti corong dan letakkan di atas gelas.','Isi dari bawah: kapas, arang, pasir, lalu kerikil.','Tuang air kotor pelan-pelan dari atas.','Bandingkan air sebelum dan sesudah disaring. Ingat, jangan diminum!'],aman:'Botol dipotong orang dewasa. Air hasil saringan tidak boleh diminum.'}}),
E({id:'gempa',ic:'🏢',n:'Bangunan Tahan Gempa',tag:'IPAS Bab 8 · Bentang alam Indonesia',cat:'bumi',lab:labGempa,
 q:'Bagaimana membuat bangunan tetap berdiri saat gempa?',
 tebak:{q:'Bangunan lebih kuat menghadapi gempa jika…',o:['Tinggi dan ramping','Alasnya lebar dan diberi penguat silang','Terbuat dari kaca semua'],a:1},
 m:['Uji bangunan dengan gempa','Bangunan 3 lantai bertahan di gempa kuat (7+)','Bangunan 6 lantai bertahan di gempa kuat (7+)'],
 why:`<p><b>Gempa bumi</b> terjadi ketika lapisan batuan di bawah tanah bergeser dan membuat permukaan bumi bergetar. Indonesia sering mengalami gempa karena berada di pertemuan lempeng-lempeng bumi dan dikelilingi gunung api (Cincin Api).</p><p>Bangunan dengan <b>alas lebar</b> lebih stabil. <b>Penguat silang</b> berbentuk X membuat rangka tidak mudah miring. <b>Peredam karet</b> di bawah bangunan menyerap sebagian getaran.</p><p>Makin tinggi bangunan, makin kuat ia bergoyang, jadi perlu rancangan yang lebih kuat.</p>`,
 life:'Rumah adat seperti rumah panggung di beberapa daerah Indonesia memakai sambungan kayu yang lentur sehingga tahan goyangan gempa. Gedung tinggi modern memakai peredam getaran raksasa.',
 quiz:[{q:'Mengapa Indonesia sering mengalami gempa?',o:['Berada di pertemuan lempeng bumi','Terlalu banyak hujan','Banyak pohon kelapa'],a:0},{q:'Penguat berbentuk X pada bangunan berguna untuk…',o:['Membuat rangka tidak mudah miring','Mempercantik warna','Membuat bangunan lebih ringan'],a:0},{q:'Saat gempa terjadi, kita sebaiknya…',o:['Berlindung di bawah meja yang kuat','Berlari sambil membawa kaca','Naik lift'],a:0}],
 rumah:{alat:['Tusuk gigi dan permen jeli atau plastisin','Nampan berisi agar-agar sebagai "tanah bergetar"'],langkah:['Buat kubus dari tusuk gigi yang disambung permen jeli.','Tumpuk menjadi bangunan 2–3 lantai.','Letakkan di atas agar-agar, lalu goyangkan nampannya.','Tambahkan tusuk gigi miring sebagai penguat silang, lalu uji lagi. Mana yang lebih kuat?'],aman:'Hati-hati dengan ujung tusuk gigi yang tajam. Lakukan bersama orang dewasa.'}})
];
};
