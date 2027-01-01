const $=s=>document.querySelector(s),INI=ALAMAT+'game/',baru=a=>a.b?'<span class="baru">Baru</span>':'';
$('#papan').innerHTML=KELOMPOK.map(([k,n])=>`<section class="petak ${k}" aria-labelledby="g-${k}"><h2 id="g-${k}">${n}</h2><div class="kotak">`+GAME.filter(a=>a.k===k).map(a=>`<a href="../${a.f}/">${baru(a)}<img src="../${a.f}/icon-192.png" alt="" width="192" height="192"><span>${a.n}</span></a>`).join('')+'</div></section>').join('');
$('#daftar').innerHTML=KELOMPOK.map(([k,n])=>`<h3 class="kel ${k}">${n}</h3><div class="kartu">`+GAME.filter(a=>a.k===k).map(a=>`<article class="app" id="${a.f}">
<img src="gambar/${a.f}.webp" alt="Tampilan game ${a.n}" width="800" height="600" loading="lazy">
<h4>${a.n} ${baru(a)}</h4><p class="r">${a.r}</p><p>${a.i}</p><p><b>Mulai dari sini:</b> ${a.m}</p>${a.c?`<p class="cat"><b>Untuk orang tua:</b> ${a.c}</p>`:''}
<p class="aksi"><a class="tbl utama" href="../${a.f}/" aria-label="Main ${a.n}">Main</a><button class="tbl" type="button" data-b="${a.f}" aria-label="Bagikan ${a.n}">Bagikan</button></p></article>`).join('')+'</div>').join('');

let tm;function info(t){const e=$('#info');e.textContent=t;e.classList.add('ada');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('ada'),3500)}
async function bagikan(judul,text,url){
  if(navigator.share){try{await navigator.share({title:judul,text,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+'\n'+url);info('Tautan sudah disalin. Tempelkan di WhatsApp.')}
  catch(e){location.href='https://wa.me/?text='+encodeURIComponent(text+'\n'+url)}}
$('#bagi').onclick=()=>bagikan('Game Belajar Anak SD',`${GAME.length} game belajar gratis untuk anak SD, lengkap dengan cara memasangnya:`,INI);
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const a=GAME.find(x=>x.f===b.dataset.b);bagikan(a.n,`${a.n}. ${a.r} Gratis, cara memasangnya ada di halaman ini:`,INI+'#'+a.f)});

function pilih(android){$('#p-ios').hidden=android;$('#p-and').hidden=!android;$('#t-ios').setAttribute('aria-pressed',!android);$('#t-and').setAttribute('aria-pressed',android)}
$('#t-ios').onclick=()=>pilih(false);$('#t-and').onclick=()=>pilih(true);
pilih(/Android/i.test(navigator.userAgent));
// daftar dibuat lewat skrip, jadi tautan #folder perlu digulir ulang
if(location.hash.length>1){const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
