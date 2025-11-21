// main.js - simple listing UI and placeholder data
const LISTINGS_CSV = ''; // later replace with published Google Sheet CSV URL
const REQUEST_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_REQUEST_FORM_ID/viewform'; // replace later

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('refresh').addEventListener('click', loadListings);
  document.getElementById('search').addEventListener('input', filterListings);
  document.getElementById('filterHostel').addEventListener('change', filterListings);
  // initial load with sample data
  renderSampleListings();
});

let allListings = [];

function renderSampleListings(){
  // Sample data — replace with fetch from Google Sheet CSV later
  allListings = [
    { listing_id:'L20251121-001', owner:'Raj Sharma', hostel:'B-Hostel', type:'Single-speed', condition:'Good', avail_from:'Any', avail_to:'Any', auto_approve:'YES', phone:'+91-XXXXXXXXXX', active_bookings:0, max_concurrent:1 },
    { listing_id:'L20251121-002', owner:'Neha Verma', hostel:'A-Hostel', type:'Geared', condition:'Fair', avail_from:'08:00', avail_to:'20:00', auto_approve:'NO', phone:'+91-YYYYYYYYYY', active_bookings:0, max_concurrent:1 }
  ];
  displayListings(allListings);
}

function displayListings(list){
  const container = document.getElementById('listings');
  container.innerHTML = '';
  if (list.length === 0) {
    container.innerHTML = '<div class="card muted">No cycles found.</div>';
    return;
  }
  list.forEach(l=>{
    const el = document.createElement('div');
    el.className = 'card listing-card';
    el.innerHTML = `
      <div class="title">${escapeHtml(l.type)} <span class="muted">(${escapeHtml(l.condition)})</span></div>
      <div class="meta">${escapeHtml(l.hostel)} • Owner: ${escapeHtml(l.owner)}</div>
      <div class="meta">Slots: ${l.active_bookings}/${l.max_concurrent} • Auto: ${l.auto_approve}</div>
      <div class="footer">
        <div class="muted small">Contact: ${escapeHtml(l.phone)}</div>
        <div>
          <a class="btn small" target="_blank" href="${buildRequestLink(l.listing_id)}">Request</a>
        </div>
      </div>
    `;
    container.appendChild(el);
  });
}

function buildRequestLink(listingId){
  // Google Form prefill param: you must insert the real entry id. We use placeholder '?entry.XXXX='
  return REQUEST_FORM_URL + '?entry.XXXX=' + encodeURIComponent(listingId);
}

function filterListings(){
  const q = document.getElementById('search').value.toLowerCase();
  const hostel = document.getElementById('filterHostel').value;
  const filtered = allListings.filter(l=>{
    const matchesQ = q === '' || (l.type + ' ' + l.owner + ' ' + l.hostel).toLowerCase().includes(q);
    const matchesHostel = !hostel || l.hostel === hostel;
    return matchesQ && matchesHostel;
  });
  displayListings(filtered);
}

// Utility: escape HTML to avoid injection issues
function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }

// TODO: later: fetch CSV from published Google Sheet and parse into allListings
async function loadListings(){
  if (!LISTINGS_CSV) {
    // using sample data
    renderSampleListings();
    return;
  }
  try {
    const res = await fetch(LISTINGS_CSV);
    const text = await res.text();
    // parse simple CSV (no commas in fields expected) - for simple sheet
    const rows = text.trim().split('\n').map(r=>r.split(',').map(c=>c.replace(/^"|"$/g,'')));
    const headers = rows.shift().map(h=>h.trim());
    allListings = rows.map(r=>{
      const obj = {};
      headers.forEach((h,i)=> obj[h]=r[i]);
      return obj;
    });
    displayListings(allListings);
  } catch(err){
    console.error('Failed to load CSV', err);
    renderSampleListings();
  }
}
