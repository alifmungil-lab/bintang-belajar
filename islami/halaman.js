const $=s=>document.querySelector(s),INI=ALAMAT+'islami/';
$('#serambi').innerHTML=APLIKASI.map(a=>`<a href="#${a.f}"><img src="../${a.f}/icon-512.png" alt="" width="192" height="192">${a.n}</a>`).join('');
$('#daftar').innerHTML=KELOMPOK.map(([k,n])=>`<h3 class="kel">${n}</h3>`+APLIKASI.filter(a=>a.k===k).map(a=>`<article class="app" id="${a.f}">
<img src="gambar/${a.f}.webp" alt="Tampilan aplikasi ${a.n}" width="800" height="600" loading="lazy">
<div><div class="nm"><img src="../${a.f}/icon-192.png" alt="" width="58" height="58" loading="lazy"><div><h3>${a.n}</h3><p>${a.r}</p></div></div>
<p>${a.isi}</p><ol>${a.pakai.map(p=>`<li>${p}</li>`).join('')}</ol>
<p class="cat"><b>Untuk orang tua:</b> ${a.ortu}</p>
<p class="aksi"><a class="tbl utama" href="../${a.f}/">Buka ${a.n}</a><button class="tbl" type="button" data-b="${a.f}" aria-label="Bagikan ${a.n}">Bagikan</button></p></div></article>`).join('')).join('');

let tm;function info(t){const e=$('#info');e.textContent=t;e.classList.add('ada');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('ada'),3500)}
async function bagikan(judul,text,url){
  if(navigator.share){try{await navigator.share({title:judul,text,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+'\n'+url);info('Tautan sudah disalin. Tempelkan di WhatsApp.')}
  catch(e){location.href='https://wa.me/?text='+encodeURIComponent(text+'\n'+url)}}
$('#bagi').onclick=()=>bagikan('Aplikasi Islami untuk Anak SD','Sembilan aplikasi islami gratis untuk anak SD, lengkap dengan cara memasangnya:',INI);
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const a=APLIKASI.find(x=>x.f===b.dataset.b);bagikan(a.n,`${a.n}. ${a.r} Gratis, cara memasangnya ada di halaman ini:`,INI+'#'+a.f)});

function pilih(android){$('#p-ios').hidden=android;$('#p-and').hidden=!android;$('#t-ios').setAttribute('aria-pressed',!android);$('#t-and').setAttribute('aria-pressed',android)}
$('#t-ios').onclick=()=>pilih(false);$('#t-and').onclick=()=>pilih(true);
pilih(/Android/i.test(navigator.userAgent));
// daftar dibuat lewat skrip, jadi tautan #folder perlu digulir ulang
if(location.hash.length>1){const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()}
