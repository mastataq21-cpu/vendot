const DB={
 read(k,seed){try{const r=localStorage.getItem(k);if(r){const p=JSON.parse(r);if(Array.isArray(p))return p}}catch(e){}this.write(k,seed);return JSON.parse(JSON.stringify(seed))},
 write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
 vendors(){return this.read('ra_vendors',SEED_VENDORS)},saveVendors(v){return this.write('ra_vendors',v)},
 bookings(){return this.read('ra_bookings',SEED_BOOKINGS)},saveBookings(b){return this.write('ra_bookings',b)},
 reset(){['ra_vendors','ra_bookings'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}})}
};
