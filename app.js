// ── state ──
let places = loadPlaces();
let currentSort = 'rating';
let reviewRating = 0;
let reviewVibes = [];
let reviewRules = {};
let newPlaceVibes = [];

const activeFilters = { vibe: [], rule: [], ptype: [], budget: [], city: [] };

const VIBE_COLORS = {
  party: '#f06449',
  nightlife: '#e879a0',
  chill: '#2dd4a4',
  silent: '#4da6ff',
  social: '#f5a623',
  family: '#a78bfa',
  student: '#34d399',
  workfromhome: '#4da6ff'
};

const RULE_LABELS = {
  bachelor: 'Bachelor',
  nonveg: 'Non-veg',
  pets: 'Pets',
  smoking: 'Smoking',
  guests: 'Guests',
  parties: 'Parties'
};

const TYPE_LABELS = { flat: 'Apartment', pg: 'PG', society: 'Gated society', villa: 'Villa' };
const BUDGET_LABELS = { budget: 'Under ₹10k', mid: '₹10k–25k', premium: '₹25k+' };

// ── init ──
window.addEventListener('DOMContentLoaded', () => {
  animateStats();
  filterAndRender();
});

function animateStats() {
  const reviews = places.reduce((a, p) => a + p.reviews.length, 0);
  const cities = new Set(places.map(p => p.city)).size;
  countUp('statPlaces', places.length, 800);
  countUp('statReviews', reviews, 1000);
  countUp('statCities', cities, 600);
}

function countUp(id, target, duration) {
  const el = document.getElementById(id);
  const start = performance.now();
  function frame(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(p * target);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ── filters ──
function toggleFilter(btn) {
  const type = btn.dataset.type;
  const val = btn.dataset.val;
  const arr = activeFilters[type];
  const idx = arr.indexOf(val);
  if (idx > -1) { arr.splice(idx, 1); btn.classList.remove('active'); }
  else { arr.push(val); btn.classList.add('active'); }
  renderActiveBar();
  filterAndRender();
}

function renderActiveBar() {
  const bar = document.getElementById('activeBar');
  const all = [
    ...activeFilters.vibe.map(v => ({ v, label: v, key: 'vibe' })),
    ...activeFilters.rule.map(v => ({ v, label: RULE_LABELS[v] + ' ✓', key: 'rule' })),
    ...activeFilters.ptype.map(v => ({ v, label: TYPE_LABELS[v], key: 'ptype' })),
    ...activeFilters.budget.map(v => ({ v, label: BUDGET_LABELS[v], key: 'budget' })),
    ...activeFilters.city.map(v => ({ v, label: v, key: 'city' }))
  ];
  if (!all.length) { bar.innerHTML = ''; return; }
  bar.innerHTML = all.map(({ v, label, key }) =>
    `<span class="active-pill">${label}<span class="rm" onclick="removePill('${key}','${v}')">✕</span></span>`
  ).join('') + `<button class="clear-all" onclick="clearAllFilters()">Clear all</button>`;
}

function removePill(key, val) {
  const idx = activeFilters[key].indexOf(val);
  if (idx > -1) activeFilters[key].splice(idx, 1);
  document.querySelectorAll(`[data-type="${key}"][data-val="${val}"]`).forEach(b => b.classList.remove('active'));
  renderActiveBar();
  filterAndRender();
}

function clearAllFilters() {
  Object.keys(activeFilters).forEach(k => activeFilters[k] = []);
  document.querySelectorAll('.vibe-tag,.rule-tag,.type-tag').forEach(b => b.classList.remove('active'));
  renderActiveBar();
  filterAndRender();
}

function filterAndRender() {
  const q = (document.getElementById('mainSearch')?.value || '').toLowerCase().trim();
  let filtered = places.filter(p => {
    if (q && !p.name.toLowerCase().includes(q) && !p.locality.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q)) return false;
    for (const v of activeFilters.vibe) if (!p.vibes.includes(v)) return false;
    for (const r of activeFilters.rule) if (p.rules[r] === 'no') return false;
    for (const t of activeFilters.ptype) if (p.type !== t) return false;
    for (const b of activeFilters.budget) if (p.budget !== b) return false;
    for (const c of activeFilters.city) if (p.city !== c) return false;
    return true;
  });

  if (currentSort === 'reviews') filtered.sort((a, b) => b.reviews.length - a.reviews.length);
  else if (currentSort === 'recent') filtered.sort((a, b) => b.addedAt - a.addedAt);
  else filtered.sort((a, b) => b.rating - a.rating);

  const countEl = document.getElementById('resultsCount');
  const subEl = document.getElementById('resultsSub');
  countEl.textContent = `${filtered.length} place${filtered.length !== 1 ? 's' : ''}`;
  const hasFilters = Object.values(activeFilters).some(a => a.length) || q;
  subEl.textContent = hasFilters ? 'matching your filters' : '';

  const grid = document.getElementById('cardsGrid');
  const empty = document.getElementById('emptyState');
  if (!filtered.length) { grid.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  grid.innerHTML = filtered.map(renderCard).join('');
}

// ── card rendering ──
function renderCard(p) {
  const vibeBar = p.vibes.map(v => `<div class="vib-seg" style="background:${VIBE_COLORS[v] || '#888'}44;border-right:1px solid #fff08"></div>`).join('');
  const vibePills = p.vibes.map(v => `<span class="vpill ${v}">${v}</span>`).join('');
  const ruleChips = Object.entries(p.rules).map(([k, v]) => {
    const icon = v === 'yes' ? 'ti-check' : v === 'no' ? 'ti-x' : 'ti-minus';
    return `<span class="rchip ${v}"><i class="ti ${icon}"></i>${RULE_LABELS[k]}</span>`;
  }).join('');
  const stars = '★'.repeat(Math.round(p.rating));
  return `
    <div class="card" onclick="openDetail('${p.id}')">
      <div class="card-vibe-bar">${vibeBar}</div>
      <div class="card-body">
        <div class="card-top-row">
          <div>
            <div class="card-name">${p.name}</div>
            <div class="card-loc"><i class="ti ti-map-pin" style="font-size:.7rem"></i>${p.locality}, ${p.city}</div>
          </div>
          <div class="rating-badge"><i class="ti ti-star" style="font-size:.75rem"></i>${p.rating}</div>
        </div>
        <div class="card-vibes">${vibePills}</div>
        <div class="card-rules">${ruleChips}</div>
        <div class="card-snippet">${p.snippet}</div>
      </div>
      <div class="card-footer">
        <span class="card-reviews">${p.reviews.length} review${p.reviews.length !== 1 ? 's' : ''}</span>
        <span class="card-type-badge">${TYPE_LABELS[p.type] || p.type}</span>
      </div>
    </div>`;
}

// ── detail modal ──
function openDetail(id) {
  const p = places.find(x => x.id === id);
  if (!p) return;

  const vibeBar = p.vibes.map(v =>
    `<div style="flex:1;background:${VIBE_COLORS[v] || '#888'};opacity:.7"></div>`
  ).join('');

  const ruleItems = Object.entries(p.rules).map(([k, v]) => {
    const conf = p.ruleConfidence?.[k] || 0;
    return `
      <div class="detail-rule-item">
        <span class="detail-rule-name">${RULE_LABELS[k]}</span>
        <span class="detail-rule-val ${v}">${v === 'yes' ? 'Allowed' : v === 'no' ? 'Not allowed' : 'Depends'}</span>
        ${conf ? `<span class="detail-conf">reported by ${conf} residents</span>` : ''}
      </div>`;
  }).join('');

  const reviewsHtml = p.reviews.map(r => `
    <div class="review-item">
      <div class="review-header">
        <span class="review-author">${r.author || 'Anonymous'}</span>
        <span class="review-date">${r.date || ''}</span>
      </div>
      <div class="review-rating">${'★'.repeat(r.rating || 0)}${'☆'.repeat(5 - (r.rating || 0))}</div>
      ${r.vibes?.length ? `<div class="review-vibes">${r.vibes.map(v => `<span class="vpill ${v}">${v}</span>`).join('')}</div>` : ''}
      <div class="review-text">${r.text}</div>
    </div>`).join('');

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-vibe-bar">${vibeBar}</div>
    <div class="detail-header">
      <div class="detail-name">${p.name}</div>
      <div class="detail-loc"><i class="ti ti-map-pin"></i>${p.locality}, ${p.city}</div>
      <div class="detail-meta-row">
        <span class="detail-rating"><i class="ti ti-star"></i>${p.rating} / 5</span>
        <span class="card-type-badge">${TYPE_LABELS[p.type] || p.type}</span>
        <span class="card-type-badge">${BUDGET_LABELS[p.budget] || p.budget}</span>
        <span class="card-reviews">${p.reviews.length} reviews</span>
      </div>
    </div>
    <p style="font-size:.88rem;color:var(--text-secondary);line-height:1.65;margin-bottom:1.25rem">${p.snippet}</p>
    <div class="detail-section">
      <div class="detail-section-label">Building rules — community verified</div>
      <div class="detail-rules-grid">${ruleItems}</div>
    </div>
    <div class="detail-section">
      <div class="detail-section-label">Resident reviews</div>
      <div class="detail-reviews">${reviewsHtml || '<p style="color:var(--text-muted);font-size:.85rem">No reviews yet.</p>'}</div>
      <button class="btn-ghost detail-add-review-btn" onclick="closeModal('detailModal');openModal('addReviewModal');document.getElementById('rv_place').value='${p.name}, ${p.city}'">
        <i class="ti ti-edit"></i> Add your review
      </button>
    </div>`;

  openModal('detailModal');
}

// ── review submission ──
function setRating(val) {
  reviewRating = val;
  document.querySelectorAll('.star-btn').forEach((b, i) => {
    b.classList.toggle('active', i < val);
  });
}

function toggleReviewTag(btn, type) {
  btn.classList.toggle('active');
  const val = btn.dataset.val;
  const idx = reviewVibes.indexOf(val);
  if (idx > -1) reviewVibes.splice(idx, 1);
  else reviewVibes.push(val);
}

function setRule(btn) {
  const rule = btn.dataset.rule;
  const val = btn.dataset.val;
  reviewRules[rule] = val;
  btn.closest('.rule-toggle-row').querySelectorAll('.rtoggle').forEach(b => {
    b.className = b.className.replace(/active-\w+/g, '').trim();
  });
  btn.classList.add(`active-${val}`);
}

function submitReview() {
  const placeName = document.getElementById('rv_place').value.trim();
  const text = document.getElementById('rv_text').value.trim();
  const author = document.getElementById('rv_name').value.trim() || 'Anonymous';

  if (!placeName) { showToast('Enter a building name', 'error'); return; }
  if (!reviewRating) { showToast('Please give a star rating', 'error'); return; }
  if (!text) { showToast('Write at least a sentence about the place', 'error'); return; }

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });

  // try to match existing place
  const match = places.find(p =>
    placeName.toLowerCase().includes(p.name.toLowerCase()) ||
    p.name.toLowerCase().includes(placeName.split(',')[0].toLowerCase())
  );

  if (match) {
    match.reviews.unshift({ author, date: dateStr, rating: reviewRating, vibes: [...reviewVibes], text });
    // update rule confidence from review
    Object.entries(reviewRules).forEach(([k, v]) => {
      if (!match.ruleConfidence) match.ruleConfidence = {};
      match.ruleConfidence[k] = (match.ruleConfidence[k] || 0) + 1;
      // update overall rule verdict by count
      const verifiedCount = match.ruleConfidence[k];
      if (verifiedCount >= 3) match.rules[k] = v;
    });
    // recalculate rating
    const avg = match.reviews.reduce((a, r) => a + r.rating, 0) / match.reviews.length;
    match.rating = parseFloat(avg.toFixed(1));
    // update vibes from reviews
    const vcount = {};
    match.reviews.forEach(r => r.vibes?.forEach(v => vcount[v] = (vcount[v] || 0) + 1));
    match.vibes = Object.entries(vcount).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
    savePlaces(places);
    showToast('Review added! Thanks for helping others.', 'success');
  } else {
    // create new place from review
    const parts = placeName.split(',');
    const newPlace = {
      id: 'p' + Date.now(),
      name: parts[0].trim(),
      locality: parts[1]?.trim() || '',
      city: parts[parts.length - 1]?.trim() || '',
      type: 'flat',
      budget: 'mid',
      vibes: [...reviewVibes],
      rules: { ...reviewRules, bachelor: reviewRules.bachelor || 'partial', nonveg: reviewRules.nonveg || 'partial', pets: 'partial', smoking: 'no', guests: 'partial', parties: 'partial' },
      ruleConfidence: {},
      rating: reviewRating,
      snippet: text.slice(0, 120) + (text.length > 120 ? '...' : ''),
      reviews: [{ author, date: dateStr, rating: reviewRating, vibes: [...reviewVibes], text }],
      addedAt: Date.now() / 1000
    };
    Object.keys(reviewRules).forEach(k => newPlace.ruleConfidence[k] = 1);
    places.unshift(newPlace);
    savePlaces(places);
    showToast('New place added from your review!', 'success');
  }

  // reset form
  reviewRating = 0; reviewVibes = []; reviewRules = {};
  document.getElementById('rv_place').value = '';
  document.getElementById('rv_text').value = '';
  document.getElementById('rv_name').value = '';
  document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('#reviewVibeTags .vibe-tag').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.rtoggle').forEach(b => b.className = b.className.replace(/active-\w+/g, '').trim());

  closeModal('addReviewModal');
  animateStats();
  filterAndRender();
}

// ── add place ──
function toggleNewPlaceTag(btn) {
  btn.classList.toggle('active');
  const val = btn.dataset.val;
  const idx = newPlaceVibes.indexOf(val);
  if (idx > -1) newPlaceVibes.splice(idx, 1);
  else newPlaceVibes.push(val);
}

function addPlace() {
  const name = document.getElementById('ap_name').value.trim();
  const locality = document.getElementById('ap_locality').value.trim();
  const city = document.getElementById('ap_city').value.trim();
  const type = document.getElementById('ap_type').value;
  const budget = document.getElementById('ap_budget').value;
  const desc = document.getElementById('ap_desc').value.trim();

  if (!name || !city) { showToast('Name and city are required', 'error'); return; }

  const newPlace = {
    id: 'p' + Date.now(),
    name, locality, city, type, budget,
    vibes: [...newPlaceVibes],
    rules: { bachelor: 'partial', nonveg: 'partial', pets: 'partial', smoking: 'no', guests: 'partial', parties: 'partial' },
    ruleConfidence: {},
    rating: 0,
    snippet: desc || 'No description yet. Be the first to review!',
    reviews: [],
    addedAt: Date.now() / 1000
  };

  places.unshift(newPlace);
  savePlaces(places);

  document.getElementById('ap_name').value = '';
  document.getElementById('ap_locality').value = '';
  document.getElementById('ap_city').value = '';
  document.getElementById('ap_desc').value = '';
  document.querySelectorAll('#addPlaceVibeTags .vibe-tag').forEach(b => b.classList.remove('active'));
  newPlaceVibes = [];

  closeModal('addPlaceModal');
  animateStats();
  filterAndRender();
  showToast('Place added! Write the first review for it.', 'success');
}

// ── modal utils ──
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalIfOverlay(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}

// ── toast ──
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => { t.className = 'toast'; }, 3000);
}
