document.addEventListener('DOMContentLoaded',()=>{
 const f=$('#bookForm');
 if(f){const vs=activeVendors(),sv=$('#vendor'),sp=$('#pkg');
  sv.innerHTML='<option value="">Pilih vendor</option>'+vs.map(v=>`<option value="${esc(v.id)}">${esc(v.name)}</option>`).join('');
  const fill=()=>{const v=vs.find(x=>x.id===sv.value);sp.innerHTML='<option value="">Pilih paket</option>'+(v?packagesOf(v).map((p,i)=>`<option value="${i}">${p.name} — ${rp(p.price)}</option>`).join(''):'')};
  sv.value=param('vendor');fill();sp.value=param('pkg');sv.onchange=fill;
  f.date.min=new Date().toISOString().slice(0,10);
  f.onsubmit=e=>{e.preventDefault();if(!check(f))return;
   const v=vs.find(x=>x.id===sv.value),p=packagesOf(v)[+sp.value],d=Object.fromEntries(new FormData(f));
   const b={id:'RA-'+Date.now().toString(36).toUpperCase().slice(-6),name:d.name.trim(),email:d.email.trim(),phone:d.phone.trim(),type:d.type,date:d.date,loc:d.loc.trim(),guests:+d.guests,vendorId:v.id,vendorName:v.name,pkgName:p.name,pkgPrice:p.price,notes:d.notes.trim(),status:'Pending',created:new Date().toISOString().slice(0,10)};
   const all=DB.bookings();all.push(b);
   if(!DB.saveBookings(all)){toast('Gagal menyimpan. Penyimpanan browser penuh atau dinonaktifkan.','error');return}
   toast('Booking berhasil dikirim!');
   $('#bookWrap').innerHTML=`<div class="box" role="status"><h2>✅ Booking berhasil dikirim</h2><p>ID booking Anda:</p><h1 style="color:var(--acc)">${b.id}</h1><p>${esc(b.vendorName)} — Paket ${b.pkgName} (${rp(b.pkgPrice)})</p><p class="muted">Simpan ID ini. Vendor akan menghubungi Anda melalui email atau telepon.</p><a class="btn" href="index.html">Kembali ke Beranda</a></div>`}}
 const r=$('#regForm');
 if(r){$('#rcat').innerHTML=catOptions(false);
  r.onsubmit=e=>{e.preventDefault();if(!check(r))return;const d=Object.fromEntries(new FormData(r)),all=DB.vendors();
   all.push({id:'v'+Date.now().toString(36),name:d.name.trim(),owner:d.owner.trim(),email:d.email.trim(),phone:d.phone.trim(),cat:d.cat,loc:d.loc.trim(),price:+d.price,desc:d.desc.trim(),rating:0,status:'menunggu'});
   if(!DB.saveVendors(all)){toast('Gagal menyimpan data.','error');return}
   r.reset();toast('Pendaftaran terkirim! Admin akan meninjau vendor Anda.')}}
});
