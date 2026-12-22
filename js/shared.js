// Shared category definitions, metadata, and header search helper
(function () {
  const CATEGORIES = [
    {
      id: 'alkali',
      label: 'Alkali Metals',
      singular: 'Alkali Metal',
      color: '#9E3F49',
      gradient: 'linear-gradient(135deg, #722F37, #9E3F49)',
      description: 'Alkali metals are highly reactive metals in Group 1 of the periodic table (excluding hydrogen). Each has a single valence electron that it readily donates in chemical reactions.',
      properties: [
        'Soft, silvery metals with low density',
        'Low melting and boiling points compared to other metals',
        'React vigorously with water to form alkaline hydroxides',
        'Low electronegativity; form +1 cations',
        'Examples: Lithium (Li), Sodium (Na), Potassium (K)'
      ]
    },
    {
      id: 'alkaline',
      label: 'Alkaline Earth',
      singular: 'Alkaline Earth Metal',
      color: '#CC6600',
      gradient: 'linear-gradient(135deg, #994D00, #CC6600)',
      description: 'Alkaline earth metals occupy Group 2 of the periodic table. They have two valence electrons and are reactive, though less vigorously so than alkali metals.',
      properties: [
        'Silvery-white, reactive metals',
        'Higher melting points and densities than alkali metals',
        'Form +2 cations and basic oxides/hydroxides',
        'Examples: Beryllium (Be), Magnesium (Mg), Calcium (Ca)'
      ]
    },
    {
      id: 'transition',
      label: 'Transition Metals',
      singular: 'Transition Metal',
      color: '#4682B4',
      gradient: 'linear-gradient(135deg, #2D5986, #4682B4)',
      description: 'Transition metals occupy the d-block (Groups 3–12) in the center of the periodic table. Their d-orbitals enable variable oxidation states and catalytic activity.',
      properties: [
        'Excellent conductors of heat and electricity',
        'Generally high melting points and densities (except Hg)',
        'Often form vividly colored compounds and alloys',
        'Frequently exhibit multiple oxidation states',
        'Examples: Iron (Fe), Copper (Cu), Gold (Au), Titanium (Ti)'
      ]
    },
    {
      id: 'post-transition',
      label: 'Post-Transition',
      singular: 'Post-Transition Metal',
      color: '#3D9999',
      gradient: 'linear-gradient(135deg, #2B6E6E, #3D9999)',
      description: 'Post-transition metals sit in the p-block between transition metals and metalloids. They are metallic but generally softer with lower melting points than transition metals.',
      properties: [
        'Softer and lower-melting than most transition metals',
        'Higher electronegativity than d-block metals',
        'Often form amphoteric oxides',
        'Examples: Aluminum (Al), Gallium (Ga), Tin (Sn), Lead (Pb)'
      ]
    },
    {
      id: 'metalloid',
      label: 'Metalloids',
      singular: 'Metalloid',
      color: '#6B8E23',
      gradient: 'linear-gradient(135deg, #556B2F, #6B8E23)',
      description: 'Metalloids sit along the diagonal border between metals and nonmetals, exhibiting intermediate physical and chemical properties.',
      properties: [
        'Intermediate electrical conductivity (key semiconductors)',
        'Brittle, often lustrous solids at room temperature',
        'Can form alloys with metals and covalent compounds with nonmetals',
        'Examples: Boron (B), Silicon (Si), Germanium (Ge), Arsenic (As)'
      ]
    },
    {
      id: 'nonmetal',
      label: 'Nonmetals',
      singular: 'Nonmetal',
      color: '#5E6A75',
      gradient: 'linear-gradient(135deg, #3B444B, #5E6A75)',
      description: 'Reactive nonmetals include hydrogen and the nonmetallic p-block elements (C, N, O, P, S, Se). They tend to gain or share electrons in covalent bonds.',
      properties: [
        'Poor conductors of heat and electricity (graphite excepted)',
        'Include gases (H, N, O) and brittle solids (C, P, S, Se)',
        'High ionization energies and electronegativities',
        'Essential building blocks of organic and biological chemistry'
      ]
    },
    {
      id: 'halogen',
      label: 'Halogens',
      singular: 'Halogen',
      color: '#7851A9',
      gradient: 'linear-gradient(135deg, #663399, #7851A9)',
      description: 'Halogens occupy Group 17 and have seven valence electrons, one short of a noble-gas shell, making the lighter halogens highly reactive.',
      properties: [
        'Highly reactive nonmetals (lighter members)',
        'Exist as diatomic molecules (F₂, Cl₂, Br₂, I₂)',
        'Form halide salts when reacting with metals',
        'Span all three classical states at STP: gas (F, Cl), liquid (Br), solid (I)'
      ]
    },
    {
      id: 'noble',
      label: 'Noble Gases',
      singular: 'Noble Gas',
      color: '#CD6155',
      gradient: 'linear-gradient(135deg, #A93226, #CD6155)',
      description: 'Noble gases occupy Group 18 with filled valence shells. Lighter members are extremely unreactive monatomic gases; superheavy oganesson is predicted to behave differently due to relativistic effects.',
      properties: [
        'Very low chemical reactivity (He–Rn)',
        'Colorless, odorless monatomic gases at STP (He–Rn)',
        'Low boiling points; widely used in lighting, lasers, and cryogenics',
        'Examples: Helium (He), Neon (Ne), Argon (Ar), Xenon (Xe)'
      ]
    },
    {
      id: 'lanthanide',
      label: 'Lanthanides',
      singular: 'Lanthanide',
      color: '#2980B9',
      gradient: 'linear-gradient(135deg, #1A5276, #2980B9)',
      description: 'Lanthanides are the 15 f-block elements from lanthanum (57) to lutetium (71), characterized by filling of the 4f subshell.',
      properties: [
        'Silvery-white, relatively soft rare-earth metals',
        'Very similar +3 oxidation-state chemistry',
        'Strong magnetic and luminescent (phosphor/laser) properties',
        'Examples: Cerium (Ce), Neodymium (Nd), Europium (Eu), Gadolinium (Gd)'
      ]
    },
    {
      id: 'actinide',
      label: 'Actinides',
      singular: 'Actinide',
      color: '#27AE60',
      gradient: 'linear-gradient(135deg, #196F3D, #27AE60)',
      description: 'Actinides are the 15 f-block elements from actinium (89) to lawrencium (103), characterized by filling of the 5f subshell. All actinides are radioactive.',
      properties: [
        'All isotopes are radioactive',
        'Elements beyond uranium (Z > 92) are predominantly synthetic',
        'Wide range of oxidation states among early actinides (Th–Pu)',
        'Examples: Thorium (Th), Uranium (U), Plutonium (Pu), Californium (Cf)'
      ]
    }
  ];

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

  function getCategory(id) {
    return CATEGORY_MAP[id] || {
      id: 'unknown',
      label: 'Other',
      singular: 'Element',
      color: '#4682B4',
      gradient: 'linear-gradient(135deg, #2D5986, #4682B4)',
      description: 'Element category.',
      properties: []
    };
  }

  function initElementSearch(inputEl, buttonEl, containerEl, elements) {
    if (!inputEl || !containerEl || !Array.isArray(elements)) return;

    const dropdown = document.createElement('div');
    dropdown.className = 'search-results';
    dropdown.setAttribute('role', 'listbox');
    containerEl.appendChild(dropdown);

    let activeIndex = -1;

    function closeDropdown() {
      dropdown.style.display = 'none';
      activeIndex = -1;
    }

    function renderMatches(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      dropdown.innerHTML = '';
      activeIndex = -1;

      if (!q) {
        closeDropdown();
        return;
      }

      const matches = elements.filter(el => {
        const cat = getCategory(el.category);
        return (
          el.name.toLowerCase().includes(q) ||
          el.symbol.toLowerCase().includes(q) ||
          String(el.number) === q ||
          String(el.number).startsWith(q) ||
          el.category.includes(q) ||
          cat.label.toLowerCase().includes(q) ||
          cat.singular.toLowerCase().includes(q)
        );
      });

      // Rank exact symbol / number / prefix matches first
      matches.sort((a, b) => {
        const score = (el) => {
          if (String(el.number) === q || el.symbol.toLowerCase() === q) return 0;
          if (el.name.toLowerCase().startsWith(q)) return 1;
          return 2;
        };
        return score(a) - score(b) || a.number - b.number;
      });

      if (matches.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'search-empty';
        empty.textContent = 'No matching elements found';
        dropdown.appendChild(empty);
        dropdown.style.display = 'block';
        return;
      }

      matches.slice(0, 20).forEach(el => {
        const cat = getCategory(el.category);
        const link = document.createElement('a');
        link.className = 'search-result-item';
        link.href = `element.html?z=${el.number}`;
        link.setAttribute('role', 'option');
        link.tabIndex = 0;

        const dot = document.createElement('span');
        dot.className = 'search-dot';
        dot.style.background = cat.gradient;

        const info = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'search-result-title';
        title.textContent = el.name;

        const meta = document.createElement('div');
        meta.className = 'search-result-meta';

        const symSpan = document.createElement('span');
        symSpan.textContent = el.symbol;
        const numSpan = document.createElement('span');
        numSpan.textContent = `#${el.number}`;
        const catSpan = document.createElement('span');
        catSpan.textContent = cat.singular;

        meta.append(symSpan, numSpan, catSpan);
        info.append(title, meta);
        link.append(dot, info);
        dropdown.appendChild(link);
      });

      dropdown.style.display = 'block';
    }

    inputEl.addEventListener('input', () => renderMatches(inputEl.value));

    if (buttonEl) {
      buttonEl.addEventListener('click', (e) => {
        e.preventDefault();
        renderMatches(inputEl.value);
        inputEl.focus();
      });
    }

    function handleKeydown(e) {
      const items = Array.from(dropdown.querySelectorAll('.search-result-item'));
      if (e.key === 'Escape') {
        closeDropdown();
        inputEl.focus();
        return;
      }
      if (!items.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        items[activeIndex].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? items.length - 1 : activeIndex - 1;
        items[activeIndex].focus();
      } else if (e.key === 'Enter' && document.activeElement === inputEl) {
        e.preventDefault();
        items[0].click();
      }
    }

    inputEl.addEventListener('keydown', handleKeydown);
    dropdown.addEventListener('keydown', handleKeydown);

    document.addEventListener('click', (e) => {
      if (!containerEl.contains(e.target)) closeDropdown();
    });
  }

  window.ReactifyShared = {
    CATEGORIES,
    CATEGORY_MAP,
    getCategory,
    initElementSearch
  };
})();
