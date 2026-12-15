const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rp=n=>'Rp '+Number(n).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catName=id=>(CATEGORIES.find(c=>c.id===id)||{}).name||id;
const param=k=>new URLSearchParams(location.search).get(k)||'';
const activeVendors=()=>DB.vendors().filter(v=>v.status==='aktif');
const catOptions=(all)=>(all?'<option value="">Semua kategori</option>':'<option value="">Pilih kategori</option>')+CATEGORIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
// Gambar ilustrasi dibuat lokal (SVG) agar proyek berjalan offline tanpa file gambar eksternal.
function img(cat,i=0){const k=CATEGORIES.findIndex(c=>c.id===cat),h=(Math.max(k,0)*40+i*25)%360;
 const s=`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h},35%,75%)'/><stop offset='1' stop-color='hsl(${h+30},40%,55%)'/></linearGradient></defs><rect width='600' height='400' fill='url(#g)'/><text x='300' y='235' font-size='110' text-anchor='middle'>${(CATEGORIES[k]||{}).icon||'🎉'}</text></svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(s)}
function toast(msg,type=''){let t=$('#toasts');if(!t){t=document.createElement('div');t.id='toasts';t.setAttribute('aria-live','polite');document.body.append(t)}
 const e=document.createElement('div');e.className='toast '+type;e.textContent=msg;t.append(e);setTimeout(()=>e.remove(),4000)}
function check(form){const today=new Date().toISOString().slice(0,10);let ok=true;
 $$('[required]',form).forEach(el=>{const v=el.value.trim();let m='';
  if(!v)m='Wajib diisi';else if(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))m='Format email tidak valid';
  else if(el.type==='tel'&&!/^[0-9+\-\s]{8,15}$/.test(v))m='Nomor telepon tidak valid';
  else if(el.type==='date'&&v<today)m='Tanggal tidak boleh sudah lewat';else if(el.type==='number'&&+v<1)m='Minimal 1';
  el.setAttribute('aria-invalid',!!m);let e=el.parentElement.querySelector('.err');
  if(!e){e=document.createElement('small');e.className='err';el.parentElement.append(e)}e.textContent=m;if(m)ok=false});
 if(!ok)toast('Periksa kembali isian yang ditandai.','error');return ok}
function card(v){return `<article class="card"><img src="${img(v.cat)}" alt="Ilustrasi ${esc(v.name)}"><div class="pad"><span class="tag">${esc(catName(v.cat))}</span><h3>${esc(v.name)}</h3><p class="muted">📍 ${esc(v.loc)} • ⭐ ${v.rating||'Baru'}</p><p>Mulai dari <b>${rp(v.price)}</b></p><a class="btn sm" href="vendor-detail.html?id=${esc(v.id)}">Lihat Detail</a></div></article>`}
document.addEventListener('DOMContentLoaded',()=>{
 const p=location.pathname.split('/').pop()||'index.html',L=[['index.html','Beranda'],['vendors.html','Cari Vendor'],['vendor-register.html','Daftar Vendor'],['admin.html','Admin']];
 document.body.insertAdjacentHTML('afterbegin',`<header class="nav"><div class="wrap"><a class="logo" href="index.html">Ruang<b>Acara</b></a><button id="burger" aria-label="Buka menu" aria-expanded="false">☰</button><nav class="links" id="links">${L.map(l=>`<a href="${l[0]}"${l[0]===p?' aria-current="page" style="color:var(--acc)"':''}>${l[1]}</a>`).join('')}</nav></div></header>`);
 document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><b>RuangAcara</b><span>Temukan Vendor Terbaik untuk Acara Impianmu.</span><span>✉ halo@ruangacara.example • ☎ 021-0000-0000 • Jakarta, Indonesia</span><small>Situs demonstrasi. Seluruh data vendor, ulasan, dan booking adalah contoh fiktif.</small></div></footer>`);
 $('#burger').onclick=e=>{const o=$('#links').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
 if($('#cats')){$('#cats').innerHTML=CATEGORIES.map(c=>`<a class="cat" href="vendors.html?cat=${c.id}"><span>${c.icon}</span>${c.name}</a>`).join('');
  $('#popular').innerHTML=activeVendors().sort((a,b)=>b.rating-a.rating).slice(0,6).map(card).join('');
  $('#sc').innerHTML=catOptions(true);
  $('#heroSearch').onsubmit=e=>{e.preventDefault();location.href=`vendors.html?q=${encodeURIComponent($('#sq').value)}&cat=${$('#sc').value}`}}
});
