// Mesin permainan: membaca program, menjalankan robot, dan mencari jalan terpendek. Tidak menyentuh layar.
// Perintah: M maju, L belok kiri, R belok kanan, J lompat, F jurus, N ulangi n kali,
//           U ulangi sampai bendera, b jika di ubin biru, p jika di ubin pink, w jika depan tertutup
// Peta: # tembok, . jalan, * kristal, o lubang, b/p ubin warna, B/P ubin warna berisi kristal, ^>v< robot, F bendera
const WADAH='NUbpw';
let BID=0;
const blok=(t,n,isi)=>({id:++BID,t,...(t==='N'?{n:n||3}:{}),...(WADAH.includes(t)?{isi:isi||[]}:{})});
function urai(s){const [a,f='']=s.split('|');const baca=str=>{let i=0;const isi=()=>{const L=[];while(i<str.length&&str[i]!==']'){const c=str[i++];
    if(/\d/.test(c)){i++;const x=isi();i++;L.push(blok('N',+c,x))}else if(c==='*'||'bpw'.includes(c)){i++;const x=isi();i++;L.push(blok(c==='*'?'U':c,0,x))}else L.push(blok(c))}return L};return isi()};
  return {utama:baca(a),jurus:baca(f)}}
const tulisL=L=>L.map(b=>b.isi?`${b.t==='N'?b.n:b.t==='U'?'*':b.t}[${tulisL(b.isi)}]`:b.t).join('');
const tulis=p=>tulisL(p.utama)+(p.jurus.length?'|'+tulisL(p.jurus):'');
const hitungL=L=>L.reduce((s,b)=>s+1+(b.isi?hitungL(b.isi):0),0);
const hitung=p=>hitungL(p.utama)+hitungL(p.jurus);
const DX=[0,1,0,-1],DY=[-1,0,1,0];
function peta_(m){const g=m.split('/').map(r=>r.split('')),K=[];let s=null,f=null;const w=Math.max(...g.map(r=>r.length));
  g.forEach((r,y)=>{while(r.length<w)r.push('#');r.forEach((c,x)=>{const d='^>v<'.indexOf(c);if(c===' ')r[x]='#';if(d>=0){s={x,y,d};r[x]='.'}else if(c==='F'){f={x,y};r[x]='.'}else if('*BP'.includes(c)){K.push({x,y});r[x]=c==='*'?'.':c.toLowerCase()}})});
  return {g,w,h:g.length,s,f,k:K}}
const sel_=(P,x,y)=>P.g[y]&&P.g[y][x]||'#';
const injak=(P,x,y)=>!'#o'.includes(sel_(P,x,y));
// Menghasilkan satu kejadian untuk setiap langkah robot.
function* jalankan(P,prog,batas=260){let {x,y,d}=P.s,n=0;const K=new Set(),amb=()=>{const i=P.k.findIndex(k=>k.x===x&&k.y===y);if(i>=0&&!K.has(i)){K.add(i);return i}return -1};
  const tiba=()=>P.f&&x===P.f.x&&y===P.f.y;
  function* daftar(L,dlm){for(const b of L){if(++n>batas)return 'habis';let r;
      if(b.t==='M'){const nx=x+DX[d],ny=y+DY[d];if(!injak(P,nx,ny)){yield {k:'tabrak',b,x,y,d,nx,ny,apa:sel_(P,nx,ny)==='o'?'lubang':'tembok'};return 'tabrak'}x=nx;y=ny;yield {k:'maju',b,x,y,d,kr:amb()};if(tiba())return 'menang'}
      else if(b.t==='J'){const mx=x+DX[d],my=y+DY[d],nx=mx+DX[d],ny=my+DY[d];if(sel_(P,mx,my)==='#'||!injak(P,nx,ny)){const t=sel_(P,mx,my)==='#';yield {k:'tabrak',b,x,y,d,nx:t?mx:nx,ny:t?my:ny,apa:!t&&sel_(P,nx,ny)==='o'?'lubang':'tembok',lompat:!t};return 'tabrak'}x=nx;y=ny;yield {k:'lompat',b,x,y,d,kr:amb()};if(tiba())return 'menang'}
      else if(b.t==='L'||b.t==='R'){d=(d+(b.t==='L'?3:1))%4;yield {k:'belok',b,x,y,d,arah:b.t==='L'?-1:1}}
      else if(b.t==='F'){if(dlm>12)return 'habis';yield {k:'panggil',b,x,y,d};r=yield* daftar(prog.jurus,dlm+1);if(r)return r}
      else if(b.t==='N'){for(let i=1;i<=b.n;i++){yield {k:'putar',b,x,y,d,i};r=yield* daftar(b.isi,dlm);if(r)return r}}
      else if(b.t==='U'){while(true){if(++n>batas)return 'habis';yield {k:'putar',b,x,y,d};r=yield* daftar(b.isi,dlm);if(r)return r}}
      else{const ya=b.t==='w'?!injak(P,x+DX[d],y+DY[d]):sel_(P,x,y)===b.t;yield {k:'cek',b,x,y,d,ya};if(ya){r=yield* daftar(b.isi,dlm);if(r)return r}}}}
  const r=(yield* daftar(prog.utama,0))||'selesai';return {r,x,y,d,k:K.size}}
function hasil(P,prog){const it=jalankan(P,prog),J=[];let s;while(!(s=it.next()).done)J.push(s.value);return {...s.value,jejak:J}}
// Jalan terpendek (jumlah perintah paling sedikit) dengan semua kristal.
function cari(P,lompat=true,semua=true){const N=semua?P.k.length:0,full=(1<<N)-1,key=(x,y,d,m)=>((y*20+x)*4+d)*(full+1)+m,seen=new Map(),kr=(x,y,m)=>{if(!N)return 0;const i=P.k.findIndex(k=>k.x===x&&k.y===y);return i<0?m:m|1<<i};
  if(!P.s||!P.f)return null;const a=[P.s.x,P.s.y,P.s.d,0];seen.set(key(...a),null);let Q=[a];
  while(Q.length){const R=[];for(const [x,y,d,m] of Q)for(const c of lompat?'MLRJ':'MLR'){let X=x,Y=y,D=d;
      if(c==='L')D=(d+3)%4;else if(c==='R')D=(d+1)%4;else{const j=c==='J'?2:1;if(j===2&&sel_(P,x+DX[d],y+DY[d])==='#')continue;X+=DX[d]*j;Y+=DY[d]*j;if(!injak(P,X,Y))continue}
      const M=kr(X,Y,m),k=key(X,Y,D,M),tiba=X===P.f.x&&Y===P.f.y;if(seen.has(k)||(tiba&&M!==full))continue;seen.set(k,[key(x,y,d,m),c]);
      if(tiba){let s='',q=k;while(seen.get(q)){const [p,ch]=seen.get(q);s=ch+s;q=p}return s}R.push([X,Y,D,M])}Q=R}
  return null}
// Labirin acak: jalan berkelok, jalan buntu, kristal. rnd = pembuat angka acak 0..1
function acakPeta(rnd,W,H,pjg,{lubang=0,kristal=2,buntu=5}={}){const r=n=>Math.floor(rnd()*n);
  for(let coba=0;coba<400;coba++){const g=[...Array(H)].map(()=>Array(W).fill('#'));let x=r(W),y=r(H),d=r(4);const s={x,y,d},J=[[x,y]];g[y][x]='.';let lb=0,ok=true;
    const kosong=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&g[b][a]==='#'&&[0,1,2,3].filter(i=>g[b+DY[i]]?.[a+DX[i]]&&g[b+DY[i]][a+DX[i]]!=='#').length<=1;
    while(J.length<pjg){const A=[0,1,2,3].filter(i=>kosong(x+DX[i],y+DY[i])&&(i!==(d+2)%4));if(!A.length){ok=false;break}
      const i=A.includes(d)&&rnd()<.45?d:A[r(A.length)];d=i;x+=DX[i];y+=DY[i];
      if(lb<lubang&&J.length>1&&rnd()<.3&&kosong(x+DX[i],y+DY[i])){g[y][x]='o';lb++;x+=DX[i];y+=DY[i]}g[y][x]='.';J.push([x,y])}
    if(!ok||lb<lubang)continue;const f={x,y};
    for(let n=0,t=0;n<buntu&&t<200;t++){const a=r(W),b=r(H);if(kosong(a,b)&&Math.abs(a-f.x)+Math.abs(b-f.y)>1&&[0,1,2,3].some(i=>g[b+DY[i]]?.[a+DX[i]]==='.')){g[b][a]='.';n++}}
    const T=J.slice(1,-1).sort(()=>rnd()-.5).slice(0,kristal);g[s.y][s.x]='^>v<'[s.d];g[f.y][f.x]='F';for(const [a,b] of T)g[b][a]='*';
    return potong(g.map(r=>r.join('')).join('/'))}
  return '>.*.F'}
function potong(m){let g=m.split('/');const isi=r=>/[^#]/.test(r);while(!isi(g[0]))g.shift();while(!isi(g[g.length-1]))g.pop();while(g.every(r=>r[0]==='#'))g=g.map(r=>r.slice(1));while(g.every(r=>r[r.length-1]==='#'))g=g.map(r=>r.slice(0,-1));return g.join('/')}
if(typeof module!=='undefined')module.exports={urai,tulis,hitung,peta_,hasil,cari,acakPeta,potong,DX,DY};
