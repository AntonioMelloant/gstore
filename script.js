/* ===================================
   G. STORE — JAVASCRIPT
   
   🛒 CATÁLOGO DE PRODUTOS ORIGINAIS
   =================================== */

// ───── CONFIGURAÇÕES ─────
const WHATSAPP_NUMBER = '5511991899436'; // Número oficial da G. Store
const UPLOADED_BASE = 'img';

// Limpar resquícios de sincronizações antigas se houver no navegador
try {
  localStorage.removeItem('gstore_inventory');
  localStorage.removeItem('gstore_cloud_url');
  localStorage.removeItem('gstore_cloud_key');
} catch(e) {}

// ───── ESTOQUE OFICIAL DA LOJA (4 PRODUTOS ORIGINAIS) ─────
const PRODUCTS = [
  {
    id: 'jaqueta-tommy-hilfiger-black',
    name: 'Jaqueta Tommy Hilfiger Lightweight',
    brand: 'Tommy Hilfiger',
    category: 'Jaqueta',
    size: 'M',
    pricePix: 670.00,
    priceCredit: 729.99,
    price: 670.00,
    available: true,
    images: [
      'img/media_1788732999145.jpg',
      'img/media_1788732999127.jpg',
      'img/media_1788732999140.jpg',
      'img/media_1788732999163.jpg',
      'img/media_1788732999176.jpg'
    ],
    description: 'Jaqueta Tommy Hilfiger Original na cor preta. Modelo leve com isolamento térmico (Lightweight Insulation), resistente ao vento e à água (Wind & Water Resistant). Possui estampa discreta HILFIGER na gola, patch emborrachado com bandeira clássica na manga e bolsos com zíper.',
    specs: [
      'Tamanho: M',
      'Condição: Novo com etiqueta / 100% Original',
      'Tecnologia: Water Resistant & Wind Resistant',
      'Isolamento: Lightweight Insulation',
      'Cor: Preto',
      'Pix: R$ 670,00',
      'Cartão: R$ 729,99 (até 12x sem juros)'
    ]
  },
  {
    id: 'moletom-champion-crewneck-white',
    name: 'Moletom Champion Crewneck Branco',
    brand: 'Champion',
    category: 'Moletom',
    size: 'M',
    pricePix: 349.99,
    priceCredit: 409.99,
    price: 349.99,
    available: true,
    images: [
      'img/media_1788733377289.jpg',
      'img/media_1788733389232.jpg'
    ],
    description: 'Moletom Gola Careca (Crewneck) Champion Original na cor branca. Possui bordado exclusivo no peito, patch clássico do logo "C" da Champion no punho da manga e etiqueta original anexada.',
    specs: [
      'Tamanho: M',
      'Condição: Novo com etiqueta original',
      'Modelo: Gola Careca (Crewneck)',
      'Detalhes: Bordado no peito + Patch "C" na manga',
      'Cor: Branco',
      'Pix: R$ 349,99',
      'Cartão: R$ 409,99 (até 12x sem juros)'
    ]
  },
  {
    id: 'camisa-nike-tottenham-green',
    name: 'Camisa Nike Tottenham Hotspur Third',
    brand: 'Nike',
    category: 'Camisa de Time',
    size: 'G',
    pricePix: 349.99,
    priceCredit: 429.99,
    price: 349.99,
    available: true,
    images: [
      'img/media_1788816686257.jpg',
      'img/media_1788816686239.jpg',
      'img/media_1788816686210.jpg',
      'img/media_1788816686226.jpg'
    ],
    description: 'Camisa Oficial Nike Tottenham Hotspur Third. Design exclusivo em tom verde camuflado gráfico, com o lendário Swoosh duplo da Nike na vertical, escudo especial bordado com a mensagem "Audere-Est-Facere" e selo de autenticidade Nike Engineered.',
    specs: [
      'Tamanho: G',
      'Condição: Novo com etiqueta / 100% Original Nike',
      'Modelo: Third / Coleção Especial',
      'Escudo: Bordado com lema oficial "Audere-Est-Facere"',
      'Swoosh: Duplo vertical em relevo',
      'Pix: R$ 349,99',
      'Cartão: R$ 429,99 (até 12x sem juros)'
    ]
  },
  {
    id: 'camisa-nike-chelsea-blue',
    name: 'Camisa Nike Chelsea FC Geometric Blue',
    brand: 'Nike',
    category: 'Camisa de Time',
    size: 'M',
    pricePix: 349.99,
    priceCredit: 429.99,
    price: 349.99,
    available: true,
    images: [
      'img/media_1788816970007.jpg',
      'img/media_1788816969936.jpg',
      'img/media_1788816969970.jpg'
    ],
    description: 'Camisa Oficial Nike Chelsea FC Special Edition. Estampa geométrica moderna em tons de azul elétrico e preto, com Swoosh Nike dourado, escudo oficial do Chelsea bordado com detalhes em dourado e gravação "LONDON CHELSEA FC" na gola interna.',
    specs: [
      'Tamanho: M',
      'Condição: Novo / 100% Original Nike',
      'Modelo: Special Edition Geometric',
      'Escudo: Bordado oficial Chelsea FC com bordas douradas',
      'Swoosh: Dourado em destaque',
      'Pix: R$ 349,99',
      'Cartão: R$ 429,99 (até 12x sem juros)'
    ]
  },
  {
    id: 'moletom-jordan-flight-club-beige',
    name: 'Moletom Jordan Flight Club Bege',
    brand: 'Jordan',
    category: 'Moletom',
    size: 'G',
    pricePix: 379.99,
    priceCredit: 419.99,
    price: 379.99,
    available: true,
    images: [
      'img/media_1788980963604.jpg',
      'img/media_1788980963486.jpg',
      'img/media_1788980963501.jpg',
      'img/media_1788980963515.jpg'
    ],
    description: 'Moletom Gola Careca (Crewneck) Jordan Original na cor bege/caqui. Edição especial "OFFICIAL MEMBER AIR JORDAN FLIGHT CLUB" com a icônica logo Jumpman em destaque, assinatura gravada de Michael Jordan e etiqueta original de fábrica anexada.',
    specs: [
      'Tamanho: G',
      'Condição: Novo com etiqueta original',
      'Modelo: Gola Careca (Crewneck) / Jordan Flight Club',
      'Detalhes: Estampa Official Member + Logo Jumpman + Assinatura Michael Jordan',
      'Cor: Bege / Caqui',
      'Pix: R$ 379,99',
      'Cartão: R$ 419,99 (até 12x sem juros)'
    ]
  },
  {
    id: 'moletom-celani-halfzip-preto',
    name: 'Moletom Celani Half-Zip Preto',
    brand: 'Celani',
    category: 'Moletom',
    size: 'G',
    pricePix: 139.99,
    priceCredit: 180.00,
    price: 139.99,
    available: true,
    images: [
      'img/media_1795645181275_d95e1322.jpg'
    ],
    description: 'Moletom Celani Original na cor preta. Modelo Half-Zip com zíper parcial e gola alta, design minimalista e clean. Etiqueta original Celani anexada.',
    specs: [
      'Tamanho: G',
      'Condição: Novo com etiqueta original',
      'Modelo: Half-Zip (zíper parcial com gola alta)',
      'Cor: Preto',
      'Pix: R$ 139,99',
      'Cartão: R$ 180,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'moletom-celani-halfzip-branco-p',
    name: 'Moletom Celani Half-Zip Branco',
    brand: 'Celani',
    category: 'Moletom',
    size: 'P / G',
    pricePix: 139.99,
    priceCredit: 180.00,
    price: 139.99,
    available: true,
    images: [
      'img/media_1795645181289_445a5096.jpg'
    ],
    description: 'Moletom Celani Original na cor branca/off-white. Modelo Half-Zip com zíper parcial e gola alta, design minimalista e clean. Disponível nos tamanhos P e G. Etiqueta original Celani anexada.',
    specs: [
      'Tamanhos disponíveis: P e G',
      'Condição: Novo com etiqueta original',
      'Modelo: Half-Zip (zíper parcial com gola alta)',
      'Cor: Branco / Off-White',
      'Pix: R$ 139,99',
      'Cartão: R$ 180,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'kit-bone-velejador-tommy-hilfiger-branco',
    name: 'Kit Boné + Jaqueta Velejador Tommy Hilfiger Branco',
    brand: 'Tommy Hilfiger',
    category: 'Kit / Jaqueta',
    size: 'Consultar',
    pricePix: 1040.00,
    priceCredit: 1200.00,
    price: 1040.00,
    available: true,
    images: [
      'img/media_1796598275472_8ab0d611.jpg',
      'img/media_1796598254982_083ad597.jpg'
    ],
    description: 'Kit exclusivo Tommy Hilfiger Original na cor branca, composto por Jaqueta Velejador + Boné Tommy Hilfiger. Peças novas com etiqueta original anexada, logo bordado no peito, bandeira clássica na manga e escrita HILFIGER na gola.',
    specs: [
      'Itens inclusos: Jaqueta Velejador + Boné Tommy Hilfiger',
      'Condição: Novo com etiqueta / 100% Original',
      'Cor: Branco',
      'Pix: R$ 1.040,00',
      'Cartão: R$ 1.200,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'camisa-celani-listrada-branca-preta',
    name: 'Camisa Celani Listrada Branca e Preta',
    brand: 'Celani',
    category: 'Camisa',
    size: 'GG',
    pricePix: 100.00,
    priceCredit: 125.00,
    price: 100.00,
    available: true,
    images: [
      'img/media_1796599241569_74ec4f40.jpg'
    ],
    description: 'Camiseta Celani Original listrada nas cores branco e preto com gola careca preta contrastante. Peça nova com etiqueta original Celani anexada.',
    specs: [
      'Tamanho: GG',
      'Condição: Novo com etiqueta original',
      'Modelo: Gola Careca Listrada',
      'Cor: Branco e Preto',
      'Pix: R$ 100,00',
      'Cartão: R$ 125,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'camisa-lacoste-big-croc-preta',
    name: 'Camisa Lacoste Big Croc Preta',
    brand: 'Lacoste',
    category: 'Camisa',
    size: 'M',
    pricePix: 430.00,
    priceCredit: 460.00,
    price: 430.00,
    available: true,
    images: [
      'img/media_1797297094374_308a5292.jpg',
      'img/media_1797297094362_24e8ee72.jpg',
      'img/media_1797297094238_408d65c6.jpg'
    ],
    description: 'Camiseta Lacoste Regular Fit Original na cor preta com estampa icônica Big Croc contornada em branco e detalhe vermelho, além do crocodilo clássico bordado no peito.',
    specs: [
      'Tamanho: M',
      'Condição: Novo com etiqueta / 100% Original',
      'Modelo: Regular Fit Big Croc',
      'Cor: Preto',
      'Pix: R$ 430,00',
      'Cartão: R$ 460,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'kit-celani-listrada-azul-short-preto',
    name: 'Kit Camisa Listrada Azul + Short Preto Celani',
    brand: 'Celani',
    category: 'Kit',
    size: 'Consultar',
    pricePix: 185.00,
    priceCredit: 200.00,
    price: 185.00,
    available: true,
    images: [
      'img/media_1798386889428_0e52e442.jpg'
    ],
    description: 'Kit Celani Original composto por Camiseta branca com listras azul claro + Short preto com elástico e cordão ajustável. Peças novas com etiqueta original Celani anexada.',
    specs: [
      'Itens inclusos: Camiseta Listrada Azul + Short Preto',
      'Condição: Novo com etiqueta original',
      'Pix: R$ 185,00',
      'Cartão: R$ 200,00 (até 12x sem juros)'
    ]
  },
  {
    id: 'kit-celani-branca-short-preto',
    name: 'Kit Camisa Branca + Short Preto Celani',
    brand: 'Celani',
    category: 'Kit',
    size: 'Consultar',
    pricePix: 185.00,
    priceCredit: 200.00,
    price: 185.00,
    available: true,
    images: [
      'img/media_1798386902544_d0a2d769.jpg'
    ],
    description: 'Kit Celani Original composto por Camiseta básica branca + Short preto com elástico e cordão ajustável. Peças novas com etiqueta original Celani anexada.',
    specs: [
      'Itens inclusos: Camiseta Branca + Short Preto',
      'Condição: Novo com etiqueta original',
      'Pix: R$ 185,00',
      'Cartão: R$ 200,00 (até 12x sem juros)'
    ]
  }
];


// ───── UTILITÁRIOS ─────
function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buildWhatsAppLink(productName, productSize) {
  const sizeText = productSize ? ` (Tam: ${productSize})` : '';
  const message = encodeURIComponent(
    `Olá! Vi o produto *${productName}*${sizeText} no site da G. Store e tenho interesse. Ainda está disponível?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function buildGeneralWhatsAppLink() {
  const message = encodeURIComponent(
    'Olá! Vim pelo site da G. Store e gostaria de tirar dúvidas sobre as peças disponíveis no estoque.'
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function fixImagePath(src) {
  if (!src) return '';
  if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://')) return src;
  const filename = src.split('/').pop();
  return `${UPLOADED_BASE}/${filename}`;
}

// ───── RENDERIZAÇÃO DA GRID DE PRODUTOS ─────
const CATEGORIES = ['Todos', 'Jaqueta', 'Moletom', 'Camisa', 'Camisa de Time', 'Boné', 'Calça', 'Tênis', 'Acessórios', 'Kit'];
let activeCategory = 'Todos';
let selectedBrands = new Set();
let searchQuery = '';
let sortOrder = 'relevant';

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function matchesCategory(product, category) {
  if (category === 'Todos') return true;
  const target = normalizeText(category);
  const prodCat = normalizeText(product.category);
  const prodName = normalizeText(product.name);
  const extraCats = Array.isArray(product.categories)
    ? product.categories.map(normalizeText)
    : [];

  if (target === 'camisa') {
    return prodCat.includes('camisa') || extraCats.some(c => c.includes('camisa'));
  }
  if (target === 'bone') {
    return prodCat.includes('bone') || prodName.includes('bone') || extraCats.includes('bone');
  }
  return prodCat.includes(target) || extraCats.includes(target);
}

function getFilteredProducts() {
  const q = normalizeText(searchQuery.trim());
  let list = PRODUCTS.filter(p => {
    const matchCat = matchesCategory(p, activeCategory);
    const matchBrand = selectedBrands.size === 0 || selectedBrands.has(p.brand);
    const matchSearch = !q ||
      normalizeText(p.name).includes(q) ||
      normalizeText(p.brand).includes(q) ||
      normalizeText(p.category).includes(q) ||
      normalizeText(p.description).includes(q);
    return matchCat && matchBrand && matchSearch;
  });

  if (sortOrder === 'price-asc') {
    list = [...list].sort((a, b) => (a.pricePix || a.price) - (b.pricePix || b.price));
  } else if (sortOrder === 'price-desc') {
    list = [...list].sort((a, b) => (b.pricePix || b.price) - (a.pricePix || a.price));
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const info = document.getElementById('catalog-active-info');
  if (!grid) return;

  const filtered = getFilteredProducts();

  if (info) {
    const parts = [];
    if (activeCategory !== 'Todos') parts.push(`Categoria: ${activeCategory}`);
    if (selectedBrands.size > 0) parts.push(`Marca: ${[...selectedBrands].join(', ')}`);
    if (searchQuery.trim()) parts.push(`Busca: "${searchQuery.trim()}"`);
    info.textContent = `${filtered.length} ${filtered.length === 1 ? 'peça encontrada' : 'peças encontradas'}${parts.length ? ' • ' + parts.join(' | ') : ''}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--gray); padding: 3rem 0;">Nenhum produto encontrado com esses filtros no momento.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const rawImg = (product.images && product.images.length > 0) ? product.images[0] : (product.image || '');
    const mainImg = fixImagePath(rawImg);
    const imgCount = (product.images && product.images.length > 1) ? product.images.length : 0;
    const waLink = buildWhatsAppLink(product.name, product.size);

    return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card__img-wrap">
        <img src="${mainImg}" alt="${product.name}" loading="lazy" />
        <span class="product-card__badge ${product.available ? 'product-card__badge--available' : 'product-card__badge--sold'}">
          ${product.available ? 'Disponível' : 'Vendido'}
        </span>
        <span class="product-card__brand">${product.brand}</span>
        ${imgCount > 1 ? `<span class="product-card__img-count">📷 ${imgCount} fotos</span>` : ''}
      </div>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <h3 class="product-card__name">${product.name}</h3>

        <div class="product-card__prices">
          <div class="price-pix-row">
            <span class="price-pix-val">${formatPrice(product.pricePix || product.price)}</span>
            <span class="price-pix-tag">no Pix</span>
          </div>
          ${product.priceCredit ? `<div class="price-credit-row">ou ${formatPrice(product.priceCredit)} no cartão <span class="no-interest">até 12x sem juros</span></div>` : ''}
        </div>

        <div class="product-card__meta">
          <span class="product-card__size">Tamanho: ${product.size}</span>
        </div>

        <div class="product-card__actions">
          <button class="btn-card-view" type="button">Ver Fotos</button>
          <a href="${product.available ? waLink : '#'}" target="_blank" rel="noopener" class="btn-card-wa ${product.available ? '' : 'disabled'}">
            ${product.available ? 'Comprar' : 'Vendido'}
          </a>
        </div>
      </div>
    </article>
  `;
  }).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-card-wa')) {
        e.stopPropagation();
        return;
      }
      const productId = card.dataset.productId;
      openProductModal(productId);
    });
  });
}


// ───── GERENCIAMENTO DO CARROSSEL DO MODAL ─────
let currentProduct = null;
let currentSlide = 0;
let touchStartX = 0;
let touchEndX = 0;

function setupCarousel(images) {
  const track = document.getElementById('carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');
  const thumbsContainer = document.getElementById('carousel-thumbs');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  currentSlide = 0;
  if (!images || images.length === 0) return;

  track.innerHTML = images.map((src, i) => `
    <div class="carousel-slide ${i === 0 ? 'active' : ''}">
      <img src="${src}" alt="Foto ${i + 1} de ${images.length}" />
    </div>
  `).join('');

  if (images.length > 1) {
    dotsContainer.style.display = 'flex';
    dotsContainer.innerHTML = images.map((_, i) => `
      <button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Ir para foto ${i + 1}"></button>
    `).join('');

    prevBtn.style.display = 'flex';
    nextBtn.style.display = 'flex';

    thumbsContainer.style.display = 'flex';
    thumbsContainer.innerHTML = images.map((src, i) => `
      <div class="carousel-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
        <img src="${src}" alt="Miniatura ${i + 1}" />
      </div>
    `).join('');
  } else {
    dotsContainer.style.display = 'none';
    thumbsContainer.style.display = 'none';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
  }

  updateCarousel();
}

function goToSlide(index) {
  if (!currentProduct || !currentProduct.images) return;
  const total = currentProduct.images.length;
  if (total === 0) return;

  currentSlide = (index + total) % total;
  updateCarousel();
}

function updateCarousel() {
  const track = document.getElementById('carousel-track');
  if (!track) return;
  const slides = track.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const thumbs = document.querySelectorAll('.carousel-thumb');

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle('active', i === currentSlide);
  });

  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}


function initCarouselEvents() {
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const thumbsContainer = document.getElementById('carousel-thumbs');
  const container = document.getElementById('carousel-container');

  if (!container) return;

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToSlide(currentSlide - 1);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToSlide(currentSlide + 1);
  });

  dotsContainer.addEventListener('click', (e) => {
    const dot = e.target.closest('.carousel-dot');
    if (dot) {
      goToSlide(parseInt(dot.dataset.index));
    }
  });

  thumbsContainer.addEventListener('click', (e) => {
    const thumb = e.target.closest('.carousel-thumb');
    if (thumb) {
      goToSlide(parseInt(thumb.dataset.index));
    }
  });

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
}

function handleSwipe() {
  const swipeThreshold = 40;
  if (touchEndX < touchStartX - swipeThreshold) {
    goToSlide(currentSlide + 1);
  }
  if (touchEndX > touchStartX + swipeThreshold) {
    goToSlide(currentSlide - 1);
  }
}


// ───── GERENCIAMENTO DO MODAL DO PRODUTO ─────
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentProduct = product;

  document.getElementById('modal-brand').textContent = product.brand;
  document.getElementById('modal-title').textContent = product.name;
  document.getElementById('modal-category').textContent = `${product.category} • Pronta Entrega`;
  
  const priceContainer = document.getElementById('modal-price');
  priceContainer.innerHTML = `
    <div class="modal-price-dual">
      <div class="modal-price-main">
        <span class="modal-price-num">${formatPrice(product.pricePix || product.price)}</span>
        <span class="modal-price-badge-pix">no Pix</span>
      </div>
      ${product.priceCredit ? `<div class="modal-price-credit">ou <strong>${formatPrice(product.priceCredit)}</strong> no cartão de crédito <span class="no-interest-badge">até 12x sem juros</span></div>` : ''}
    </div>
  `;

  document.getElementById('modal-size').textContent = `Tamanho: ${product.size}`;
  document.getElementById('modal-description').textContent = product.description || '';

  const specsList = document.getElementById('modal-specs');
  if (product.specs && product.specs.length > 0) {
    specsList.style.display = 'block';
    specsList.innerHTML = product.specs.map(spec => `<li>✓ ${spec}</li>`).join('');
  } else {
    specsList.style.display = 'none';
  }

  const badge = document.getElementById('modal-badge');
  if (product.available) {
    badge.textContent = 'Disponível';
    badge.className = 'modal-badge modal-badge--available';
  } else {
    badge.textContent = 'Vendido';
    badge.className = 'modal-badge modal-badge--sold';
  }

  const buyBtn = document.getElementById('modal-whatsapp-btn');
  if (product.available) {
    buyBtn.href = buildWhatsAppLink(product.name, product.size);
    buyBtn.classList.remove('modal-buy-btn--disabled');
    buyBtn.querySelector('span').textContent = 'Falar no WhatsApp para Comprar';
  } else {
    buyBtn.removeAttribute('href');
    buyBtn.classList.add('modal-buy-btn--disabled');
    buyBtn.querySelector('span').textContent = 'Produto Indisponível (Vendido)';
  }

  const imagesList = ((product.images && product.images.length > 0)
    ? product.images
    : [product.image]).map(fixImagePath);
  setupCarousel(imagesList);

  const backdrop = document.getElementById('modal-backdrop');
  backdrop.classList.add('active');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (!window.location.hash.includes(productId)) {
    history.pushState({ modalOpen: true, productId }, '', `#produto-${productId}`);
  }
}

function closeProductModal(isPopState = false) {
  const backdrop = document.getElementById('modal-backdrop');
  if (!backdrop || !backdrop.classList.contains('active')) return;

  backdrop.classList.remove('active');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (!isPopState && window.location.hash.startsWith('#produto-')) {
    history.pushState('', document.title, window.location.pathname + window.location.search);
  }
}

function initModalEvents() {
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!backdrop) return;

  closeBtn.addEventListener('click', () => closeProductModal());

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeProductModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
  });

  window.addEventListener('popstate', (e) => {
    if (backdrop.classList.contains('active')) {
      closeProductModal(true);
    } else if (e.state && e.state.productId) {
      openProductModal(e.state.productId);
    }
  });

  if (window.location.hash.startsWith('#produto-')) {
    const productId = window.location.hash.replace('#produto-', '');
    setTimeout(() => openProductModal(productId), 300);
  }
}


// ───── FILTROS DA SIDEBAR, BUSCA E ORDENAÇÃO ─────
function syncFilterUI() {
  const catWrap = document.getElementById('sidebar-categories');
  if (catWrap) {
    catWrap.querySelectorAll('.side-cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === activeCategory);
    });
  }

  const brandWrap = document.getElementById('sidebar-brands');
  if (brandWrap) {
    brandWrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.checked = selectedBrands.has(cb.value);
    });
  }
}

function initFilters() {
  const catWrap = document.getElementById('sidebar-categories');
  const brandWrap = document.getElementById('sidebar-brands');
  const clearBtn = document.getElementById('clear-filters-btn');
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');

  if (catWrap) {
    catWrap.innerHTML = CATEGORIES.map(cat => {
      const count = PRODUCTS.filter(p => matchesCategory(p, cat)).length;
      return `
        <button type="button" class="side-cat-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">
          <span>${cat === 'Todos' ? 'Todas' : cat}</span>
          <span class="side-cat-count">${count}</span>
        </button>
      `;
    }).join('');

    catWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.side-cat-btn');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      syncFilterUI();
      renderProducts();
    });
  }

  if (brandWrap) {
    const allBrands = ['Tommy Hilfiger', 'Champion', 'Nike', 'Puma', 'Lacoste', 'Jordan', 'Celani'];
    PRODUCTS.forEach(p => {
      if (p.brand && !allBrands.includes(p.brand)) allBrands.push(p.brand);
    });

    brandWrap.innerHTML = allBrands.map(brand => `
      <label class="brand-check">
        <input type="checkbox" value="${brand}" />
        <span>${brand}</span>
      </label>
    `).join('');

    brandWrap.addEventListener('change', (e) => {
      const cb = e.target;
      if (cb.type !== 'checkbox') return;
      if (cb.checked) selectedBrands.add(cb.value);
      else selectedBrands.delete(cb.value);
      renderProducts();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeCategory = 'Todos';
      selectedBrands.clear();
      searchQuery = '';
      sortOrder = 'relevant';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'relevant';
      syncFilterUI();
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortOrder = e.target.value;
      renderProducts();
    });
  }
}

// ───── SISTEMA DE MULTI-PÁGINAS ─────
const PAGE_IDS = ['inicio', 'sobre', 'catalogo', 'como-comprar'];

function revealPageElements(pageEl) {
  if (!pageEl) return;
  pageEl.querySelectorAll('.reveal-up, .reveal-scale').forEach((el, idx) => {
    setTimeout(() => el.classList.add('is-visible'), idx * 45);
  });
}

function navigateTo(pageId, updateHash = true) {
  const targetId = PAGE_IDS.includes(pageId) ? pageId : 'inicio';
  const navLinks = document.querySelectorAll('.nav-link');

  PAGE_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const isTarget = id === targetId;
    el.classList.toggle('page-active', isTarget);
    if (isTarget) revealPageElements(el);
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === targetId);
  });

  const drawer = document.getElementById('mobile-drawer');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (drawer && mobileBtn) {
    drawer.classList.remove('open');
    mobileBtn.classList.remove('open');
    mobileBtn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  }

  if (updateHash && window.location.hash !== `#${targetId}`) {
    history.pushState({ pageId: targetId }, '', `#${targetId}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ───── ATALHOS DE CATEGORIA / MARCA NA HOME E SEÇÃO MARCAS ─────
function initJumpLinks() {
  document.querySelectorAll('[data-jump-cat]').forEach(el => {
    el.addEventListener('click', () => {
      activeCategory = el.dataset.jumpCat;
      selectedBrands.clear();
      syncFilterUI();
      renderProducts();
      navigateTo('catalogo');
    });
  });

  document.querySelectorAll('[data-jump-brand]').forEach(el => {
    el.addEventListener('click', () => {
      activeCategory = 'Todos';
      selectedBrands.clear();
      selectedBrands.add(el.dataset.jumpBrand);
      syncFilterUI();
      renderProducts();
      navigateTo('catalogo');
    });
  });
}

// ───── NAVEGAÇÃO, MENU MOBILE E BUSCA DO TOPO ─────
function initNavigation() {
  const header = document.getElementById('header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const searchBtn = document.getElementById('nav-search-btn');

  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      mobileBtn.classList.toggle('open', isOpen);
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      navigateTo('catalogo');
      setTimeout(() => document.getElementById('catalog-search')?.focus(), 250);
    });
  }

  // Interceptar cliques em links internos das páginas (#inicio, #sobre, #marcas, #catalogo, #como-comprar)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href').replace('#', '');
    if (PAGE_IDS.includes(href)) {
      e.preventDefault();
      navigateTo(href);
    }
  });

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '');
    if (PAGE_IDS.includes(hash)) {
      navigateTo(hash, false);
    } else if (!hash.startsWith('produto-')) {
      navigateTo('inicio', false);
    }
  });

  // Página inicial baseada na URL
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash.startsWith('produto-')) {
    navigateTo('catalogo', false);
  } else if (PAGE_IDS.includes(initialHash)) {
    navigateTo(initialHash, false);
  } else {
    navigateTo('inicio', false);
  }
}

// ───── ANIMAÇÕES AO ROLAR (SCROLL REVEAL) ─────
function initScrollAnimations() {
  const activePage = document.querySelector('.page-active');
  if (activePage) revealPageElements(activePage);
}


// ───── LINKS WHATSAPP GERAIS ─────
function initWhatsAppLinks() {
  document.querySelectorAll('[data-whatsapp="general"]').forEach(el => {
    el.href = buildGeneralWhatsAppLink();
  });
}


// ───── INICIALIZAÇÃO PÁGINA ─────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initFilters();
  initJumpLinks();
  initNavigation();
  initScrollAnimations();
  initWhatsAppLinks();
  initCarouselEvents();
  initModalEvents();
});
