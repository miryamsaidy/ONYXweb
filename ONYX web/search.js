// =============================================
// PRODUCT CATALOG — add new products here too
// =============================================
const PRODUCTS = [
  // MEN — BRACELETS
  {
    name: '3MM STAINLESS TENNIS BRACELET',
    category: 'Men — Bracelets',
    price: '$14.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['tennis3silver.webp', 'tennis3gold.webp', 'tennis3fullblack.webp', 'tennis3silverblack.webp', 'tennis3model.webp'],
    colors: ['Silver', 'Gold', 'Black on Black', 'Silver on Black', 'Silver'],
    swatches: ['rgb(192, 192, 192)', 'rgb(207, 181, 59)', 'rgb(26, 26, 26)', 'rgb(74, 74, 74)']
  },
  // WOMEN — BRACELETS
  {
    name: '2MM STAINLESS TENNIS BRACELET',
    category: 'Women — Bracelets',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['tennis2silver.webp', 'tennis2gold.webp', 'tennis2fullblack.webp', 'tennis2silverblack.webp', 'tennis2model.webp'],
    colors: ['Silver', 'Gold', 'Black on Black', 'Silver on Black', 'Silver'],
    swatches: ['rgb(192, 192, 192)', 'rgb(207, 181, 59)', 'rgb(26, 26, 26)', 'rgb(74, 74, 74)']
  },
  {
    name: 'X ZIRCON TENNIS BRACELET',
    category: 'Women — Bracelets',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Tiff01.webp', 'Tiff02.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'TRIPLE ZIRCON BANGLE',
    category: 'Women — Bracelets',
    price: '$20.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Bangle001.webp', 'Bangle002.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'STATEMENT LINK BRACELET',
    category: 'Women — Bracelets',
    price: '$23.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['B1.webp', 'B2.webp', 'Bmodel.webp'],
    colors: ['Silver', 'Gold', ''],
    swatches: ['rgb(192, 192, 192)', 'rgb(207, 181, 59)']
  },
  {
    name: 'DESIGNER INSPIRED LEATHER BRACELET',
    category: 'Women — Bracelets',
    price: '$10.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Lvpink.webp', 'Lvblue.webp', 'Lvblack.webp', 'Lvwhite.webp'],
    colors: ['Pink', 'Blue', 'Black', 'White'],
    swatches: ['rgb(255, 182, 193)', 'rgb(173, 216, 230)', 'rgb(26, 26, 26)', 'rgb(240, 240, 240)']
  },
  {
    name: '3MM STAINLESS TENNIS BRACELET',
    category: 'Women — Bracelets',
    price: '$14.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['tennis3silver.webp', 'tennis3gold.webp', 'tennis3fullblack.webp', 'tennis3silverblack.webp', 'tennis3model.webp'],
    colors: ['Silver', 'Gold', 'Black on Black', 'Silver on Black', 'Silver'],
    swatches: ['rgb(192, 192, 192)', 'rgb(207, 181, 59)', 'rgb(26, 26, 26)', 'rgb(74, 74, 74)']
  },
  // WOMEN — NECKLACES
  {
    name: 'TRIO PENDANT NECKLACE',
    category: 'Women — Necklaces',
    price: '$16.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['messikan02g.webp', 'messikan02s.webp', 'messikan02model.webp'],
    colors: ['Gold', 'Silver', ''],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'STATEMENT LINK NECKLACE',
    category: 'Women — Necklaces',
    price: '$44.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['messikan03g.webp', 'messikan03s.webp', 'messikan03model.webp'],
    colors: ['Gold', 'Silver', ''],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'LINK NECKLACE',
    category: 'Women — Necklaces',
    price: '$40.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['messikan01s.webp', 'messikan01g.webp', 'messikan01model.webp'],
    colors: ['Silver', 'Gold', ''],
    swatches: ['rgb(192, 192, 192)', 'rgb(207, 181, 59)']
  },
  {
    name: 'SANTORINI NECKLACE 01',
    category: 'Women — Necklaces',
    price: '$24.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Santorini01.webp'],
    colors: ['One Size'],
    swatches: []
  },
  {
    name: 'SANTORINI NECKLACE 02',
    category: 'Women — Necklaces',
    price: '$24.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Santorini02.webp'],
    colors: ['One Size'],
    swatches: []
  },
  {
    name: 'SANTORINI NECKLACE 03',
    category: 'Women — Necklaces',
    price: '$24.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Santorini03.webp'],
    colors: ['One Size'],
    swatches: []
  },
  {
    name: 'SANTORINI NECKLACE 04',
    category: 'Women — Necklaces',
    price: '$24.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Santorini04.webp'],
    colors: ['One Size'],
    swatches: []
  },
  {
    name: 'CROSS 01',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross01g.webp', 'Cross01s.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 02',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross02g.webp', 'Cross02s.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 03',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross03g.webp', 'Cross03s.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 04',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross04s.webp'],
    colors: ['Silver'],
    swatches: ['rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 05',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross05p.webp'],
    colors: ['Pink'],
    swatches: ['rgb(255, 182, 193)']
  },
  {
    name: 'CROSS 06',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross06g.webp', 'Cross06s.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 07',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross07g.webp', 'Cross07s.webp'],
    colors: ['Gold', 'Silver'],
    swatches: ['rgb(207, 181, 59)', 'rgb(192, 192, 192)']
  },
  {
    name: 'CROSS 08',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross08g.webp'],
    colors: ['Gold'],
    swatches: ['rgb(207, 181, 59)']
  },
  {
    name: 'CROSS 09',
    category: 'Women — Necklaces',
    price: '$12.00',
    desc: 'The kind of jewelry you never have to take off. Crafted in stainless steel with premium zircon diamonds — waterproof, tarnish-free, and designed to keep up with your lifestyle.',
    images: ['Cross09g.webp'],
    colors: ['Gold'],
    swatches: ['rgb(207, 181, 59)']
  }
];

// =============================================
// SEARCH OVERLAY — injected into every page
// =============================================
document.addEventListener('DOMContentLoaded', () => {

  // Inject overlay HTML
  const overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.innerHTML = `
    <div id="search-box">
      <div id="search-top">
        <input id="search-input" type="text" placeholder="SEARCH PRODUCTS..." autocomplete="off" />
        <button id="search-close">✕</button>
      </div>
      <div id="search-results"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    #search-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 2000;
      align-items: flex-start;
      justify-content: center;
      padding-top: 80px;
    }
    #search-overlay.open { display: flex; }
    #search-box {
      background: white;
      width: 100%;
      max-width: 600px;
      max-height: 70vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    #search-top {
      display: flex;
      align-items: center;
      border-bottom: 1px solid #e8e8e8;
      padding: 0 16px;
    }
    #search-input {
      flex: 1;
      border: none;
      outline: none;
      font-size: 13px;
      letter-spacing: 2px;
      padding: 18px 0;
      font-family: Arial, sans-serif;
    }
    #search-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: #888;
      padding: 8px;
    }
    #search-close:hover { color: #111; }
    #search-results {
      overflow-y: auto;
      padding: 8px 0;
    }
    .search-result {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 20px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .search-result:hover { background: #f7f7f7; }
    .search-result img {
      width: 56px;
      height: 56px;
      object-fit: cover;
      flex-shrink: 0;
    }
    .search-result-info { display: flex; flex-direction: column; gap: 3px; }
    .search-result-name { font-size: 12px; font-weight: 600; letter-spacing: 2px; color: #111; }
    .search-result-cat  { font-size: 11px; letter-spacing: 1px; color: #888; }
    .search-result-price { font-size: 12px; color: #444; }
    .search-empty { padding: 30px 20px; text-align: center; font-size: 12px; letter-spacing: 2px; color: #aaa; }
    @media (max-width: 640px) {
      #search-overlay { padding-top: 0; align-items: flex-start; }
      #search-box { max-width: 100%; max-height: 90vh; }
    }
  `;
  document.head.appendChild(style);

  // Open / close
  document.getElementById('search-icon').addEventListener('click', () => {
    document.getElementById('search-overlay').classList.add('open');
    document.getElementById('search-input').focus();
  });

  document.getElementById('search-close').addEventListener('click', closeSearch);
  document.getElementById('search-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('search-overlay')) closeSearch();
  });

  function closeSearch() {
    document.getElementById('search-overlay').classList.remove('open');
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
  }

  // Search logic
  document.getElementById('search-input').addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    const resultsEl = document.getElementById('search-results');
    resultsEl.innerHTML = '';

    if (q.length < 1) return;

    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      resultsEl.innerHTML = '<div class="search-empty">NO RESULTS FOUND</div>';
      return;
    }

    matches.forEach(p => {
      const el = document.createElement('div');
      el.className = 'search-result';
      el.innerHTML = `
        <img src="${p.images[0]}" alt="${p.name}" />
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${p.category}</div>
          <div class="search-result-price">${p.price}</div>
        </div>
      `;
      el.addEventListener('click', () => {
        window.location.href = 'product.html?n=' + encodeURIComponent(p.name);
      });
      resultsEl.appendChild(el);
    });
  });
});
