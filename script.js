
const PRODUCTS = [{"id": "aurora-tote", "name": "Aurora Tote", "desc": "Tote minimal, interno capiente.", "color": "Caramello", "material": "Pelle vegana", "original_price": 210, "price": 149, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/aurora-tote.jpg", "tags": ["outlet"]}, {"id": "luna-cross", "name": "Luna Crossbody", "desc": "Tracolla compatta con patta magnetica.", "color": "Avorio", "material": "Pelle martellata", "original_price": 180, "price": 129, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/luna-cross.jpg", "tags": ["outlet"]}, {"id": "aria-shoulder", "name": "Aria Shoulder", "desc": "Spalla morbida dal profilo pulito.", "color": "Nero", "material": "Pelle liscia", "original_price": 195, "price": 139, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/aria-shoulder.jpg", "tags": ["outlet"]}, {"id": "sole-mini", "name": "Sole Mini", "desc": "Mini bag serale essenziale.", "color": "Miele", "material": "Pelle saffiano", "original_price": 150, "price": 109, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/sole-mini.jpg", "tags": ["outlet"]}, {"id": "eden-hobo", "name": "Eden Hobo", "desc": "Hobo morbida con zip superiore.", "color": "Oliva", "material": "Pelle martellata", "original_price": 210, "price": 149, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/eden-hobo.jpg", "tags": ["outlet"]}, {"id": "muse-satchel", "name": "Muse Satchel", "desc": "Satchel strutturata con manico.", "color": "Bordeaux", "material": "Pelle pieno fiore", "original_price": 240, "price": 179, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/muse-satchel.jpg", "tags": ["outlet"]}, {"id": "nuvola-bucket", "name": "Nuvola Bucket", "desc": "Bucket con coulisse e base rigida.", "color": "Crema", "material": "Pelle scamosciata", "original_price": 190, "price": 139, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/nuvola-bucket.jpg", "tags": ["outlet"]}, {"id": "via-backpack", "name": "Via Backpack", "desc": "Zaino slim con tasca frontale.", "color": "Cuoio", "material": "Pelle pieno fiore", "original_price": 260, "price": 189, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/via-backpack.jpg", "tags": ["outlet"]}, {"id": "duna-tote", "name": "Duna Tote", "desc": "Tote leggera 3 scomparti.", "color": "Sabbia", "material": "Pelle vegana", "original_price": 200, "price": 139, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/duna-tote.jpg", "tags": ["outlet"]}, {"id": "vela-cross", "name": "Vela Crossbody", "desc": "Crossbody essenziale regolabile.", "color": "Nude", "material": "Pelle liscia", "original_price": 170, "price": 119, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/vela-cross.jpg", "tags": ["outlet"]}, {"id": "nox-mini", "name": "Nox Mini", "desc": "Mini con pattina metallica dorata.", "color": "Nero", "material": "Pelle martellata", "original_price": 140, "price": 99, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/nox-mini.jpg", "tags": ["outlet"]}, {"id": "campo-hobo", "name": "Campo Hobo", "desc": "Hobo capiente con cuciture a vista.", "color": "Muschio", "material": "Pelle scamosciata", "original_price": 210, "price": 149, "condition": "A \u2014 leggero", "defect": "Piccola imperfezione estetica non visibile in uso quotidiano.", "image": "assets/images/campo-hobo.jpg", "tags": ["outlet"]}];

function €(p){ return "€ " + p.toFixed(2).replace('.', ','); }
function byId(id){ return document.getElementById(id); }

// Texture switcher
const TEX = {
  linen: "assets/textures/linen.jpg",
  paper: "assets/textures/paper.jpg",
  canvas: "assets/textures/canvas.jpg",
  herringbone: "assets/textures/herringbone.jpg",
  terrazzo: "assets/textures/terrazzo.jpg",
  fiber: "assets/textures/fiber.jpg",
};
function setTexture(key){
  const url = TEX[key] || TEX.linen;
  document.documentElement.style.setProperty('--tx', `url('${url}')`);
  localStorage.setItem('jj_tx', key);
}
(function initTx(){
  const saved = localStorage.getItem('jj_tx') || 'linen';
  setTexture(saved);
  document.querySelectorAll('.tx').forEach(el=> el.addEventListener('click', ()=> setTexture(el.dataset.k)));
})();

function card(p){
  return `<div class="card">
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="meta">
      <div>
        <div><strong>${p.name}</strong></div>
        <div class="small">${p.material} · ${p.color}</div>
      </div>
      <div style="text-align:right">
        <div><span class="op">${€(p.original_price)}</span> <span class="price">${€(p.price)}</span></div>
      </div>
    </div>
    <div class="actions" style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap">
      <a class="btn" href="product.html?id=${p.id}">Dettagli</a>
      <a class="btn btn-outline" href="https://wa.me/390000000000?text=Ciao%20Joa%20%26%20Joi%2C%20vorrei%20ordinare%20${encodeURIComponent(p.name)}%20al%20prezzo%20di%20${encodeURIComponent(€(p.price))}.">Ordina su WhatsApp</a>
    </div>
  </div>`;
}

function renderGrid(elId, list){ byId(elId).innerHTML = list.map(card).join(''); }

function initShop(){
  const q = byId('q'); const material = byId('material'); const count = byId('count');
  function apply(){
    const query = (q.value||'').toLowerCase();
    const mat = material.value;
    const res = PRODUCTS.filter(p =>
      (query==='' || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)) &&
      (mat==='' || p.material===mat)
    );
    renderGrid('grid', res);
    if(count) count.textContent = res.length + " modelli";
  }
  q.oninput = apply; material.onchange = apply; apply();
}

function getParam(name){ const url = new URL(window.location.href); return url.searchParams.get(name); }

function renderProduct(){
  const id = getParam('id') || '';
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  const el = byId('product');
  el.innerHTML = `
    <div><img src="${p.image}" alt="${p.name}"></div>
    <div>
      <h1>${p.name}</h1>
      <div class="small">${p.material} · ${p.color}</div>
      <h3 style="margin-top:6px">${€(p.price)} <span class="small" style="margin-left:8px;color:#8c847d;text-decoration:line-through">${€(p.original_price)}</span></h3>
      <p style="margin-top:10px">${p.desc}</p>
      <div class="actions">
        <a class="btn" href="https://wa.me/390000000000?text=Ciao%20Joa%20%26%20Joi%2C%20vorrei%20ordinare%20${encodeURIComponent(p.name)}%20al%20prezzo%20di%20${encodeURIComponent(€(p.price))}.">Ordina su WhatsApp</a>
        <a class="btn btn-outline" href="shop.html">Torna allo shop</a>
      </div>
    </div>`;

  // JSON-LD (basic)
  const ld = {
    "@context":"https://schema.org/",
    "@type":"Product",
    "name": p.name,
    "image": [location.origin + "/" + p.image],
    "description": p.desc,
    "brand": "Joa & Joi",
    "offers": { "@type":"Offer", "priceCurrency":"EUR", "price": p.price.toFixed(2), "availability":"https://schema.org/InStock" }
  };
  const tag = document.getElementById('ldp'); if(tag) tag.textContent = JSON.stringify(ld, null, 2);
}
