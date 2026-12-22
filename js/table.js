// Periodic Table Controller (table.html)
document.addEventListener('DOMContentLoaded', () => {
  const elements = window.ELEMENTS_DATA || [];
  const { CATEGORIES, getCategory, initElementSearch } = window.ReactifyShared;

  const filterBar = document.getElementById('filterBar');
  const tableGrid = document.getElementById('periodicTable');
  const legendEl = document.getElementById('legend');
  const modal = document.getElementById('categoryModal');
  const modalClose = document.getElementById('closeModal');
  const modalTitle = document.getElementById('categoryTitle');
  const modalDesc = document.getElementById('categoryDescription');
  const modalProps = document.getElementById('categoryProperties');

  let activeCategory = 'all';

  // Init header search
  initElementSearch(
    document.querySelector('.search-input'),
    document.querySelector('.search-button'),
    document.querySelector('.search-container'),
    elements
  );

  // Build filter buttons
  function buildFilters() {
    CATEGORIES.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn cat-${cat.id}`;
      btn.dataset.category = cat.id;
      btn.textContent = cat.label;
      btn.addEventListener('click', () => setFilter(cat.id));
      filterBar.appendChild(btn);
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'filter-btn filter-btn-reset active';
    resetBtn.dataset.category = 'all';
    resetBtn.textContent = 'Show All';
    resetBtn.addEventListener('click', () => setFilter('all'));
    filterBar.appendChild(resetBtn);
  }

  // Build 18-column Periodic Table Grid
  function buildTable() {
    tableGrid.innerHTML = '';

    // Lanthanide / Actinide Group-3 markers
    const lanthMarker = document.createElement('button');
    lanthMarker.type = 'button';
    lanthMarker.className = 'series-marker';
    lanthMarker.style.gridRow = '6';
    lanthMarker.style.gridColumn = '3';
    lanthMarker.innerHTML = '<span>57–71</span><span style="font-size:0.56rem;opacity:0.75">La–Lu</span>';
    lanthMarker.title = 'Highlight Lanthanides';
    lanthMarker.addEventListener('click', () => setFilter('lanthanide'));
    tableGrid.appendChild(lanthMarker);

    const actMarker = document.createElement('button');
    actMarker.type = 'button';
    actMarker.className = 'series-marker';
    actMarker.style.gridRow = '7';
    actMarker.style.gridColumn = '3';
    actMarker.innerHTML = '<span>89–103</span><span style="font-size:0.56rem;opacity:0.75">Ac–Lr</span>';
    actMarker.title = 'Highlight Actinides';
    actMarker.addEventListener('click', () => setFilter('actinide'));
    tableGrid.appendChild(actMarker);

    // Row labels for f-block
    const lanthLabel = document.createElement('div');
    lanthLabel.className = 'series-row-label';
    lanthLabel.style.gridRow = '9';
    lanthLabel.style.gridColumn = '1 / span 3';
    lanthLabel.textContent = 'Lanthanides (57–71)';
    tableGrid.appendChild(lanthLabel);

    const actLabel = document.createElement('div');
    actLabel.className = 'series-row-label';
    actLabel.style.gridRow = '10';
    actLabel.style.gridColumn = '1 / span 3';
    actLabel.textContent = 'Actinides (89–103)';
    tableGrid.appendChild(actLabel);

    // Render all 118 element tiles
    elements.forEach(el => {
      const tile = document.createElement('a');
      tile.href = `element.html?z=${el.number}`;
      tile.className = `element-tile cat-${el.category}`;
      tile.dataset.category = el.category;
      tile.dataset.number = String(el.number);
      tile.style.gridRow = String(el.tableRow);
      tile.style.gridColumn = String(el.tableCol);
      tile.title = `${el.name} (${el.symbol}) — Atomic #${el.number}, ${el.categoryLabel}`;

      const numSpan = document.createElement('span');
      numSpan.className = 'tile-num';
      numSpan.textContent = String(el.number);

      const symSpan = document.createElement('span');
      symSpan.className = 'tile-sym';
      symSpan.textContent = el.symbol;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'tile-name';
      nameSpan.textContent = el.name;

      tile.append(numSpan, symSpan, nameSpan);
      tableGrid.appendChild(tile);
    });
  }

  function setFilter(categoryId) {
    activeCategory = categoryId;

    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === categoryId);
    });

    tableGrid.querySelectorAll('.element-tile').forEach(tile => {
      if (categoryId === 'all') {
        tile.classList.remove('dimmed', 'highlighted');
      } else if (tile.dataset.category === categoryId) {
        tile.classList.remove('dimmed');
        tile.classList.add('highlighted');
      } else {
        tile.classList.add('dimmed');
        tile.classList.remove('highlighted');
      }
    });
  }

  // Build clickable legend that opens Category Info Modal
  function buildLegend() {
    CATEGORIES.forEach(cat => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'legend-item';
      item.title = `Learn about ${cat.label}`;

      const swatch = document.createElement('span');
      swatch.className = `legend-swatch cat-${cat.id}`;

      const label = document.createElement('span');
      label.textContent = cat.label;

      item.append(swatch, label);
      item.addEventListener('click', () => openCategoryModal(cat.id));
      legendEl.appendChild(item);
    });
  }

  function openCategoryModal(categoryId) {
    const cat = getCategory(categoryId);
    modalTitle.innerHTML = '';

    const swatch = document.createElement('span');
    swatch.className = `legend-swatch cat-${cat.id}`;
    swatch.style.width = '18px';
    swatch.style.height = '18px';
    const titleText = document.createElement('span');
    titleText.textContent = cat.label;
    modalTitle.append(swatch, titleText);

    modalDesc.textContent = cat.description;
    modalProps.innerHTML = '';

    if (cat.properties.length) {
      const heading = document.createElement('strong');
      heading.textContent = 'Key Properties:';
      const ul = document.createElement('ul');
      cat.properties.forEach(prop => {
        const li = document.createElement('li');
        li.textContent = prop;
        ul.appendChild(li);
      });
      modalProps.append(heading, ul);
    }

    modal.classList.add('open');
    modalClose.focus();
  }

  function closeCategoryModal() {
    modal.classList.remove('open');
  }

  modalClose.addEventListener('click', closeCategoryModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCategoryModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeCategoryModal();
    }
  });

  buildFilters();
  buildTable();
  buildLegend();
});
