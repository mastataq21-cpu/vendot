// DATA DEMONSTRASI — seluruh vendor, ulasan, dan booking di bawah adalah contoh fiktif.
const CATEGORIES=[{id:'eo',name:'Event Organizer',icon:'🎪'},{id:'wo',name:'Wedding Organizer',icon:'💍'},{id:'catering',name:'Catering',icon:'🍽️'},{id:'dekorasi',name:'Dekorasi',icon:'🌸'},{id:'foto',name:'Fotografi & Videografi',icon:'📸'},{id:'venue',name:'Venue',icon:'🏛️'},{id:'sound',name:'Sound System',icon:'🔊'},{id:'mua',name:'Makeup Artist',icon:'💄'},{id:'hiburan',name:'Hiburan',icon:'🎤'}];
const SEED_VENDORS=[
['Nusantara Event Pro','eo','Jakarta',4.8,15000000,'Penyelenggara seminar, gathering, dan acara korporat dengan pengalaman lebih dari 8 tahun.'],
['Sakura Wedding Planner','wo','Bandung',4.9,35000000,'Wedding organizer yang mengurus pernikahan adat maupun modern dari persiapan hingga hari-H.'],
['Dapur Bu Rini Catering','catering','Yogyakarta',4.7,45000,'Katering prasmanan dan nasi box dengan menu Nusantara. Harga per porsi.'],
['Bunga Lestari Dekorasi','dekorasi','Surabaya',4.6,8000000,'Dekorasi pelaminan, backdrop, dan rangkaian bunga segar untuk berbagai tema.'],
['Lensa Cerita Studio','foto','Jakarta',4.8,5500000,'Fotografer dan videografer pernikahan, ulang tahun, dan acara perusahaan.'],
['Gedung Taman Asri','venue','Bandung',4.5,20000000,'Ballroom dan taman terbuka berkapasitas hingga 500 tamu dengan area parkir luas.'],
['Swara Prima Sound','sound','Semarang',4.4,3500000,'Sewa sound system, lighting, dan operator untuk acara indoor maupun outdoor.'],
['Ayu Rias Makeup','mua','Denpasar',4.9,2500000,'Makeup artist pengantin dan wisuda, tersedia paket busana adat Bali dan Jawa.'],
['Gita Nada Entertainment','hiburan','Jakarta',4.7,6000000,'Live band, MC, dan penampil akustik untuk resepsi dan acara perusahaan.']
].map((v,i)=>({id:'v'+(i+1),name:v[0],cat:v[1],loc:v[2],rating:v[3],price:v[4],desc:v[5],owner:'Pemilik Demo '+(i+1),email:'demo'+(i+1)+'@contoh.id',phone:'0812000000'+i,status:'aktif'}));
const SEED_BOOKINGS=[
{id:'RA-DEMO01',name:'Dewi Anggraini',email:'dewi@contoh.id',phone:'081234567890',type:'Pernikahan',date:'2027-03-14',loc:'Bandung',guests:300,vendorId:'v2',vendorName:'Sakura Wedding Planner',pkgName:'Standar',pkgPrice:63000000,notes:'Data demo.',status:'Pending',created:'2026-12-01'},
{id:'RA-DEMO02',name:'PT Maju Bersama',email:'hrd@contoh.id',phone:'081298765432',type:'Seminar',date:'2027-01-20',loc:'Jakarta',guests:150,vendorId:'v1',vendorName:'Nusantara Event Pro',pkgName:'Hemat',pkgPrice:15000000,notes:'Data demo.',status:'Confirmed',created:'2026-12-05'}];
const REVIEWS=[['Rina S.',5,'Pelayanan ramah dan hasilnya melebihi harapan. Sangat direkomendasikan!'],['Budi H.',4,'Tepat waktu dan profesional. Komunikasi lancar sepanjang persiapan.'],['Maya P.',5,'Tim sangat membantu, acara kami berjalan lancar tanpa kendala.']];
function packagesOf(v){const n=['Hemat','Standar','Premium'],m=[1,1.8,3],d=['Cocok untuk acara kecil','Paling diminati','Layanan lengkap eksklusif'],it=[['Konsultasi awal','1 tim profesional'],['Konsultasi awal','2 tim profesional','Revisi 1x'],['Konsultasi awal','Tim penuh','Revisi tanpa batas','Prioritas jadwal']];
return n.map((x,i)=>({name:x,price:Math.round(v.price*m[i]/1000)*1000,desc:d[i],items:it[i]}))}
