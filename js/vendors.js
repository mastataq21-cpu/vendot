document.addEventListener('DOMContentLoaded',()=>{
 if($('#grid')){const vs=activeVendors();
  $('#fcat').innerHTML=catOptions(true);
  $('#floc').innerHTML='<option value="">Semua lokasi</option>'+[...new Set(vs.map(v=>v.loc))].sort().map(l=>`<option>${esc(l)}</option>`).join('');
  $('#q').value=param('q');$('#fcat').value=param('cat');
  const run=()=>{const q=$('#q').value.toLowerCase(),c=$('#fcat').value,l=$('#floc').value,s=$('#sort').value;
   let r=vs.filter(v=>(!q||v.name.toLowerCase().includes(q))&&(!c||v.cat===c)&&(!l||v.loc===l));
   if(s)r.sort((a,b)=>s==='asc'?a.price-b.price:b.price-a.price);
   $('#count').textContent=r.length+' vendor ditemukan';
   $('#grid').innerHTML=r.length?r.map(card).join(''):'<p class="box">Tidak ada vendor yang cocok. Ubah kata kunci atau filter Anda.</p>'};
  $$('#q,#fcat,#floc,#sort').forEach(e=>e.addEventListener('input',run));run()}
 if($('#detail')){const v=DB.vendors().find(x=>x.id===param('id'));
  if(!v){$('#detail').innerHTML='<div class="box"><h2>Vendor tidak ditemukan</h2><a class="btn" href="vendors.html">Kembali ke katalog</a></div>';return}
  document.title=v.name+' — RuangAcara';
  $('#detail').innerHTML=`<div class="two"><div><span class="tag">${esc(catName(v.cat))}</span><h1 style="font-size:2.2rem;margin:8px 0">${esc(v.name)}</h1><p class="muted">📍 ${esc(v.loc)} • ⭐ ${v.rating||'Baru'} • Pemilik: ${esc(v.owner)}</p><p style="margin-top:12px">${esc(v.desc)}</p>
  <h2 style="margin-top:28px">Portofolio</h2><div class="gal">${[0,1,2,3].map(i=>`<img src="${img(v.cat,i)}" alt="Portofolio ${i+1}">`).join('')}</div></div>
  <aside class="box" style="align-self:start"><p class="muted">Mulai dari</p><h2>${rp(v.price)}</h2><a class="btn acc" href="booking.html?vendor=${esc(v.id)}">Pesan Sekarang</a></aside></div>
  <h2>Paket Layanan</h2><div class="grid">${packagesOf(v).map((p,i)=>`<div class="box"><h3>${p.name}</h3><p class="muted">${p.desc}</p><h3 style="color:var(--acc);margin:8px 0">${rp(p.price)}</h3><ul class="chk">${p.items.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn out sm" href="booking.html?vendor=${esc(v.id)}&pkg=${i}">Pilih Paket</a></div>`).join('')}</div>
  <h2 style="margin-top:32px">Ulasan Pelanggan <small class="muted">(contoh data demo)</small></h2><div class="grid">${REVIEWS.map(r=>`<div class="box"><b>${r[0]}</b> <span>${'⭐'.repeat(r[1])}</span><p>${r[2]}</p></div>`).join('')}</div>`}
});
