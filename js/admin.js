// Login admin ini HANYA untuk demo (kata sandi tertulis di kode) — TIDAK aman untuk produksi.
const ST=['Pending','Confirmed','Completed','Cancelled'],VS=['aktif','menunggu','nonaktif'];
const authed=()=>sessionStorage.getItem('ra_admin')==='1';
function show(){$('#gate').hidden=authed();$('#app').hidden=!authed();if(authed())render()}
function render(){const vs=DB.vendors(),bs=DB.bookings();
 $('#stats').innerHTML=[['Total vendor',vs.length],['Total booking',bs.length],['Booking pending',bs.filter(b=>b.status==='Pending').length],['Vendor menunggu',vs.filter(v=>v.status==='menunggu').length]].map(s=>`<div class="box"><b>${s[1]}</b>${s[0]}</div>`).join('');
 $('#vt').innerHTML=vs.map(v=>`<tr><td>${esc(v.name)}</td><td>${esc(catName(v.cat))}</td><td>${esc(v.loc)}</td><td>${v.status}</td><td class="row"><a class="btn sm out" href="vendor-detail.html?id=${esc(v.id)}">Lihat</a><button class="btn sm" data-a="ev" data-id="${esc(v.id)}">Edit</button><button class="btn sm del" data-a="dv" data-id="${esc(v.id)}">Hapus</button></td></tr>`).join('')||'<tr><td colspan="5">Belum ada vendor.</td></tr>';
 $('#bt').innerHTML=bs.map(b=>`<tr><td>${esc(b.id)}</td><td>${esc(b.name)}</td><td>${esc(b.vendorName)}</td><td>${esc(b.date)}</td><td><select data-a="st" data-id="${esc(b.id)}" aria-label="Status ${esc(b.id)}">${ST.map(s=>`<option${s===b.status?' selected':''}>${s}</option>`).join('')}</select></td><td class="row"><button class="btn sm out" data-a="bd" data-id="${esc(b.id)}">Detail</button><button class="btn sm del" data-a="db" data-id="${esc(b.id)}">Hapus</button></td></tr>`).join('')||'<tr><td colspan="6">Belum ada booking.</td></tr>'}
function openVendor(v){const f=$('#vf');f.reset();$$('[aria-invalid]',f).forEach(e=>e.removeAttribute('aria-invalid'));
 $('#vtitle').textContent=v?'Edit Vendor':'Tambah Vendor';f.id_.value=v?v.id:'';
 ['name','owner','email','phone','cat','loc','price','desc','status'].forEach(k=>f[k].value=v?v[k]:(k==='status'?'aktif':k==='price'?'1000000':''));$('#vd').showModal()}
document.addEventListener('DOMContentLoaded',()=>{
 $('#vf').cat.innerHTML=catOptions(false);$('#vf').status.innerHTML=VS.map(s=>`<option>${s}</option>`).join('');
 $('#login').onsubmit=e=>{e.preventDefault();if($('#pw').value==='admin123'){sessionStorage.setItem('ra_admin','1');show()}else toast('Kata sandi salah.','error')};
 $('#logout').onclick=()=>{sessionStorage.removeItem('ra_admin');show()};
 $('#reset').onclick=()=>{if(confirm('Kembalikan semua data ke contoh awal?')){DB.reset();render();toast('Data demo dipulihkan.')}};
 $('#addV').onclick=()=>openVendor();$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 $$('[data-tab]').forEach(b=>b.onclick=()=>{$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pv').hidden=b.dataset.tab!=='v';$('#pb').hidden=b.dataset.tab!=='b'});
 $('#vf').onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f))return;const vs=DB.vendors(),d=Object.fromEntries(new FormData(f));
  const o={name:d.name.trim(),owner:d.owner.trim(),email:d.email.trim(),phone:d.phone.trim(),cat:d.cat,loc:d.loc.trim(),price:+d.price,desc:d.desc.trim(),status:d.status},i=vs.findIndex(v=>v.id===d.id_);
  if(i>=0)vs[i]={...vs[i],...o};else vs.push({id:'v'+Date.now().toString(36),rating:0,...o});
  DB.saveVendors(vs);$('#vd').close();render();toast('Vendor disimpan.')};
 document.body.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.tagName==='SELECT')return;const id=t.dataset.id,a=t.dataset.a;
  if(a==='ev')openVendor(DB.vendors().find(v=>v.id===id));
  if(a==='dv'&&confirm('Hapus vendor ini?')){DB.saveVendors(DB.vendors().filter(v=>v.id!==id));render();toast('Vendor dihapus.')}
  if(a==='db'&&confirm('Hapus booking ini?')){DB.saveBookings(DB.bookings().filter(b=>b.id!==id));render();toast('Booking dihapus.')}
  if(a==='bd'){const b=DB.bookings().find(x=>x.id===id);$('#bdc').innerHTML=`<h2>Booking ${esc(b.id)}</h2><p><b>${esc(b.name)}</b><br>${esc(b.email)} • ${esc(b.phone)}</p><p>${esc(b.type)} pada ${esc(b.date)} di ${esc(b.loc)}, ${b.guests} tamu</p><p>${esc(b.vendorName)} — ${esc(b.pkgName)} (${rp(b.pkgPrice)})</p><p>Status: ${b.status}</p><p class="muted">Catatan: ${esc(b.notes)||'-'}</p>`;$('#bd').showModal()}});
 document.body.addEventListener('change',e=>{if(e.target.dataset.a!=='st')return;const bs=DB.bookings(),b=bs.find(x=>x.id===e.target.dataset.id);b.status=e.target.value;DB.saveBookings(bs);render();toast('Status diperbarui: '+b.status)});
 show()});
