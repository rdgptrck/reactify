// Element Detail Controller (element.html)
document.addEventListener('DOMContentLoaded', () => {
  const elements = window.ELEMENTS_DATA || [];
  const { getCategory, initElementSearch } = window.ReactifyShared;
  const { createBohrModel } = window.ReactifyBohr;

  // Init header search
  initElementSearch(
    document.querySelector('.search-input'),
    document.querySelector('.search-button'),
    document.querySelector('.search-container'),
    elements
  );

  // Resolve requested element from ?z=, ?symbol=, or ?name= (default Hydrogen)
  const params = new URLSearchParams(window.location.search);
  const zParam = parseInt(params.get('z') || '', 10);
  const symParam = (params.get('symbol') || '').trim().toLowerCase();
  const nameParam = (params.get('name') || '').trim().toLowerCase();

  let element = null;
  if (!Number.isNaN(zParam)) {
    element = elements.find(e => e.number === zParam);
  }
  if (!element && symParam) {
    element = elements.find(e => e.symbol.toLowerCase() === symParam);
  }
  if (!element && nameParam) {
    element = elements.find(e => e.name.toLowerCase() === nameParam);
  }
  if (!element) {
    element = elements[0]; // Hydrogen fallback
  }

  const cat = getCategory(element.category);

  // Page title & breadcrumb
  document.title = `${element.name} (${element.symbol}) — Reactify Periodic Table`;
  document.getElementById('breadcrumbCurrent').textContent = element.name;

  // Prev / Next navigation
  const prevBtn = document.getElementById('prevElementBtn');
  const nextBtn = document.getElementById('nextElementBtn');
  const prevEl = elements.find(e => e.number === element.number - 1);
  const nextEl = elements.find(e => e.number === element.number + 1);

  if (prevEl) {
    prevBtn.href = `element.html?z=${prevEl.number}`;
    prevBtn.textContent = `← ${prevEl.number} ${prevEl.symbol}`;
    prevBtn.title = `Previous: ${prevEl.name}`;
  } else {
    prevBtn.classList.add('disabled');
    prevBtn.removeAttribute('href');
    prevBtn.textContent = '← Start';
  }

  if (nextEl) {
    nextBtn.href = `element.html?z=${nextEl.number}`;
    nextBtn.textContent = `${nextEl.number} ${nextEl.symbol} →`;
    nextBtn.title = `Next: ${nextEl.name}`;
  } else {
    nextBtn.classList.add('disabled');
    nextBtn.removeAttribute('href');
    nextBtn.textContent = 'End →';
  }

  // Left/Right arrow keyboard shortcut (when not typing in search)
  document.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft' && prevEl) {
      window.location.href = `element.html?z=${prevEl.number}`;
    } else if (e.key === 'ArrowRight' && nextEl) {
      window.location.href = `element.html?z=${nextEl.number}`;
    }
  });

  // Header badge & meta
  const badge = document.getElementById('elementBadge');
  badge.className = `element-badge cat-${element.category}`;
  document.getElementById('elementNumber').textContent = String(element.number);
  document.getElementById('elementSymbol').textContent = element.symbol;
  document.getElementById('elementName').textContent = element.name;

  const catPill = document.getElementById('elementCategory');
  catPill.textContent = cat.singular;
  catPill.style.background = cat.gradient;

  const groupLabel = (element.category === 'lanthanide' || element.category === 'actinide')
    ? 'f-block (Group 3)'
    : `Group ${element.group}`;
  document.getElementById('elementPosition').textContent = `Period ${element.period} · ${groupLabel}`;

  // Properties grid
  const propsGrid = document.getElementById('propertiesGrid');
  const propEntries = [
    ['Atomic Mass', element.atomicMass],
    ['Density', element.density],
    ['Melting Point', element.meltingPoint],
    ['Boiling Point', element.boilingPoint],
    ['State at STP', element.state],
    ['Discovery', element.discoveryYear]
  ];
  propsGrid.innerHTML = '';
  propEntries.forEach(([label, value]) => {
    const box = document.createElement('div');
    box.className = 'property-box';
    const lbl = document.createElement('div');
    lbl.className = 'property-label';
    lbl.textContent = label;
    const val = document.createElement('div');
    val.className = 'property-value';
    val.textContent = value;
    box.append(lbl, val);
    propsGrid.appendChild(box);
  });

  // Discovery prose
  document.getElementById('discoveryText').textContent = element.discoveryText;

  // Uses & Facts with clean inline SVG bullet icons
  const checkSvg = '<svg class="feature-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M7 10.2l2 2 4-4.2"/></svg>';
  const sparkSvg = '<svg class="feature-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5l1.8 5.2L17 9.5l-5.2 1.8L10 16.5l-1.8-5.2L3 9.5l5.2-1.8L10 2.5z"/></svg>';

  function renderFeatureList(ulId, items, iconMarkup) {
    const ul = document.getElementById(ulId);
    ul.innerHTML = '';
    items.forEach(text => {
      const li = document.createElement('li');
      li.className = 'feature-item';
      li.innerHTML = iconMarkup;
      const span = document.createElement('span');
      span.textContent = text;
      li.appendChild(span);
      ul.appendChild(li);
    });
  }

  renderFeatureList('usesList', element.uses, checkSvg);
  renderFeatureList('factsList', element.facts, sparkSvg);

  // Programmatic 2D Bohr Model + working controls
  const bohrStage = document.getElementById('bohrStage');
  const bohr = createBohrModel(bohrStage, element, cat);

  document.getElementById('shellsReadout').textContent = element.shells.join(' · ');
  document.getElementById('electronTotal').textContent = `${element.number} electron${element.number === 1 ? '' : 's'} · ${element.shells.length} shell${element.shells.length === 1 ? '' : 's'}`;

  const toggleBtn = document.getElementById('btnToggleRotate');
  const zoomInBtn = document.getElementById('btnZoomIn');
  const zoomOutBtn = document.getElementById('btnZoomOut');
  const resetBtn = document.getElementById('btnResetModel');

  toggleBtn.addEventListener('click', () => {
    const spinning = bohr.toggleRotate();
    toggleBtn.classList.toggle('active', !spinning);
    toggleBtn.title = spinning ? 'Pause rotation' : 'Resume rotation';
    toggleBtn.setAttribute('aria-pressed', String(!spinning));
  });

  zoomInBtn.addEventListener('click', () => bohr.zoomIn());
  zoomOutBtn.addEventListener('click', () => bohr.zoomOut());
  resetBtn.addEventListener('click', () => {
    bohr.reset();
    toggleBtn.classList.remove('active');
    toggleBtn.title = 'Pause rotation';
    toggleBtn.setAttribute('aria-pressed', 'false');
  });
});
