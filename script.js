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
let activeBrand = 'Todas';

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

function renderProducts(category = activeCategory, brand = activeBrand) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchCat = matchesCategory(p, category);
    const matchBrand = brand === 'Todas' || p.brand === brand;
    return matchCat && matchBrand;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--gray); padding: 3rem 0;">Nenhum produto encontrado nesta categoria no momento.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const rawImg = (product.images && product.images.length > 0) ? product.images[0] : (product.image || '');
    const mainImg = fixImagePath(rawImg);
    const imgCount = (product.images && product.images.length > 1) ? product.images.length : 0;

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

        <button class="product-card__quick-view-btn" type="button">
          Ver Fotos & Comprar
        </button>
      </div>
    </article>
  `;
  }).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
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


// ───── FILTROS ─────
function initFilters() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;

  const brands = ['Todas', ...new Set(PRODUCTS.map(p => p.brand))];

  bar.innerHTML = `
    <div class="filter-group">
      <span class="filter-group__label">Categorias</span>
      <div class="filter-row" data-filter-group="category">
        ${CATEGORIES.map(cat => `
          <button class="filter-btn ${cat === activeCategory ? 'active' : ''}" data-filter-type="category" data-filter="${cat}">
            ${cat}
          </button>
        `).join('')}
      </div>
    </div>
    <div class="filter-group">
      <span class="filter-group__label">Marcas</span>
      <div class="filter-row" data-filter-group="brand">
        ${brands.map(brand => `
          <button class="filter-btn filter-btn--brand ${brand === activeBrand ? 'active' : ''}" data-filter-type="brand" data-filter="${brand}">
            ${brand === 'Todas' ? 'Todas as Marcas' : brand}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    const type = btn.dataset.filterType;
    const value = btn.dataset.filter;

    if (type === 'category') {
      activeCategory = value;
      bar.querySelectorAll('[data-filter-type="category"]').forEach(b => b.classList.remove('active'));
    } else if (type === 'brand') {
      activeBrand = value;
      bar.querySelectorAll('[data-filter-type="brand"]').forEach(b => b.classList.remove('active'));
    }

    btn.classList.add('active');
    renderProducts(activeCategory, activeBrand);
  });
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
  initWhatsAppLinks();
  initCarouselEvents();
  initModalEvents();
});
