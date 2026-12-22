// Chemical Reaction Sandbox Controller (sandbox.html)
document.addEventListener('DOMContentLoaded', () => {
  const allElements = window.ELEMENTS_DATA || [];
  const { getCategory, initElementSearch } = window.ReactifyShared;

  // Init consistent global header search
  initElementSearch(
    document.querySelector('.search-input'),
    document.querySelector('.search-button'),
    document.querySelector('.search-container'),
    allElements
  );

  const bySymbol = Object.fromEntries(allElements.map(e => [e.symbol, e]));

  // Curated sandbox groups (scientifically accurate categorization: H is in Nonmetals!)
  const SANDBOX_GROUPS = [
    { label: 'Alkali & Alkaline Earth Metals', symbols: ['Li', 'Na', 'K', 'Mg', 'Ca'] },
    { label: 'Transition & Post-Transition Metals', symbols: ['Fe', 'Cu', 'Zn', 'Ag', 'Al'] },
    { label: 'Nonmetals', symbols: ['H', 'C', 'N', 'O', 'P', 'S'] },
    { label: 'Halogens', symbols: ['F', 'Cl', 'Br', 'I'] },
    { label: 'Noble Gases', symbols: ['He', 'Ne', 'Ar'] }
  ];

  // Scientifically accurate binary synthesis reactions (order-independent lookup)
  const REACTIONS_LIST = [
    ['H', 'O',  { formula: 'H₂O',   name: 'Water',                  equation: '2 H₂ + O₂ → 2 H₂O',       type: 'Covalent Compound' }],
    ['H', 'F',  { formula: 'HF',    name: 'Hydrogen Fluoride',      equation: 'H₂ + F₂ → 2 HF',          type: 'Covalent Compound' }],
    ['H', 'Cl', { formula: 'HCl',   name: 'Hydrogen Chloride',      equation: 'H₂ + Cl₂ → 2 HCl',        type: 'Covalent Compound' }],
    ['H', 'Br', { formula: 'HBr',   name: 'Hydrogen Bromide',       equation: 'H₂ + Br₂ → 2 HBr',        type: 'Covalent Compound' }],
    ['H', 'I',  { formula: 'HI',    name: 'Hydrogen Iodide',        equation: 'H₂ + I₂ → 2 HI',          type: 'Covalent Compound' }],
    ['H', 'N',  { formula: 'NH₃',   name: 'Ammonia',                equation: 'N₂ + 3 H₂ → 2 NH₃',       type: 'Covalent Compound' }],
    ['H', 'C',  { formula: 'CH₄',   name: 'Methane',                equation: 'C + 2 H₂ → CH₄',          type: 'Covalent Compound' }],
    ['H', 'S',  { formula: 'H₂S',   name: 'Hydrogen Sulfide',       equation: 'H₂ + S → H₂S',            type: 'Covalent Compound' }],
    ['H', 'Na', { formula: 'NaH',   name: 'Sodium Hydride',         equation: '2 Na + H₂ → 2 NaH',       type: 'Ionic Compound' }],
    ['H', 'Li', { formula: 'LiH',   name: 'Lithium Hydride',        equation: '2 Li + H₂ → 2 LiH',       type: 'Ionic Compound' }],
    ['H', 'Ca', { formula: 'CaH₂',  name: 'Calcium Hydride',        equation: 'Ca + H₂ → CaH₂',          type: 'Ionic Compound' }],

    ['C', 'O',  { formula: 'CO₂',   name: 'Carbon Dioxide',         equation: 'C + O₂ → CO₂',            type: 'Covalent Compound' }],
    ['C', 'S',  { formula: 'CS₂',   name: 'Carbon Disulfide',       equation: 'C + 2 S → CS₂',           type: 'Covalent Compound' }],
    ['C', 'F',  { formula: 'CF₄',   name: 'Carbon Tetrafluoride',   equation: 'C + 2 F₂ → CF₄',          type: 'Covalent Compound' }],
    ['N', 'O',  { formula: 'NO',    name: 'Nitric Oxide',           equation: 'N₂ + O₂ → 2 NO',          type: 'Covalent Compound' }],
    ['S', 'O',  { formula: 'SO₂',   name: 'Sulfur Dioxide',         equation: 'S + O₂ → SO₂',            type: 'Covalent Compound' }],
    ['P', 'O',  { formula: 'P₄O₁₀', name: 'Phosphorus Pentoxide',   equation: 'P₄ + 5 O₂ → P₄O₁₀',       type: 'Covalent Compound' }],
    ['P', 'Cl', { formula: 'PCl₃',  name: 'Phosphorus Trichloride', equation: 'P₄ + 6 Cl₂ → 4 PCl₃',     type: 'Covalent Compound' }],

    ['Li', 'O',  { formula: 'Li₂O', name: 'Lithium Oxide',          equation: '4 Li + O₂ → 2 Li₂O',      type: 'Ionic Compound' }],
    ['Li', 'F',  { formula: 'LiF',  name: 'Lithium Fluoride',       equation: '2 Li + F₂ → 2 LiF',       type: 'Ionic Compound' }],
    ['Li', 'Cl', { formula: 'LiCl', name: 'Lithium Chloride',       equation: '2 Li + Cl₂ → 2 LiCl',     type: 'Ionic Compound' }],
    ['Li', 'N',  { formula: 'Li₃N', name: 'Lithium Nitride',        equation: '6 Li + N₂ → 2 Li₃N',      type: 'Ionic Compound' }],

    ['Na', 'F',  { formula: 'NaF',  name: 'Sodium Fluoride',        equation: '2 Na + F₂ → 2 NaF',       type: 'Ionic Compound' }],
    ['Na', 'Cl', { formula: 'NaCl', name: 'Sodium Chloride',        equation: '2 Na + Cl₂ → 2 NaCl',     type: 'Ionic Compound' }],
    ['Na', 'Br', { formula: 'NaBr', name: 'Sodium Bromide',         equation: '2 Na + Br₂ → 2 NaBr',     type: 'Ionic Compound' }],
    ['Na', 'I',  { formula: 'NaI',  name: 'Sodium Iodide',          equation: '2 Na + I₂ → 2 NaI',       type: 'Ionic Compound' }],
    ['Na', 'O',  { formula: 'Na₂O', name: 'Sodium Oxide',           equation: '4 Na + O₂ → 2 Na₂O',      type: 'Ionic Compound' }],
    ['Na', 'S',  { formula: 'Na₂S', name: 'Sodium Sulfide',         equation: '2 Na + S → Na₂S',         type: 'Ionic Compound' }],

    ['K', 'F',   { formula: 'KF',   name: 'Potassium Fluoride',     equation: '2 K + F₂ → 2 KF',         type: 'Ionic Compound' }],
    ['K', 'Cl',  { formula: 'KCl',  name: 'Potassium Chloride',     equation: '2 K + Cl₂ → 2 KCl',       type: 'Ionic Compound' }],
    ['K', 'Br',  { formula: 'KBr',  name: 'Potassium Bromide',      equation: '2 K + Br₂ → 2 KBr',       type: 'Ionic Compound' }],
    ['K', 'I',   { formula: 'KI',   name: 'Potassium Iodide',       equation: '2 K + I₂ → 2 KI',         type: 'Ionic Compound' }],
    ['K', 'O',   { formula: 'K₂O',  name: 'Potassium Oxide',        equation: '4 K + O₂ → 2 K₂O',        type: 'Ionic Compound' }],

    ['Mg', 'O',  { formula: 'MgO',  name: 'Magnesium Oxide',        equation: '2 Mg + O₂ → 2 MgO',       type: 'Ionic Compound' }],
    ['Mg', 'N',  { formula: 'Mg₃N₂',name: 'Magnesium Nitride',      equation: '3 Mg + N₂ → Mg₃N₂',       type: 'Ionic Compound' }],
    ['Mg', 'Cl', { formula: 'MgCl₂',name: 'Magnesium Chloride',     equation: 'Mg + Cl₂ → MgCl₂',        type: 'Ionic Compound' }],
    ['Mg', 'S',  { formula: 'MgS',  name: 'Magnesium Sulfide',      equation: 'Mg + S → MgS',            type: 'Ionic Compound' }],

    ['Ca', 'O',  { formula: 'CaO',  name: 'Calcium Oxide',          equation: '2 Ca + O₂ → 2 CaO',       type: 'Ionic Compound' }],
    ['Ca', 'Cl', { formula: 'CaCl₂',name: 'Calcium Chloride',       equation: 'Ca + Cl₂ → CaCl₂',        type: 'Ionic Compound' }],
    ['Ca', 'F',  { formula: 'CaF₂', name: 'Calcium Fluoride',       equation: 'Ca + F₂ → CaF₂',          type: 'Ionic Compound' }],
    ['Ca', 'S',  { formula: 'CaS',  name: 'Calcium Sulfide',        equation: 'Ca + S → CaS',            type: 'Ionic Compound' }],

    ['Al', 'O',  { formula: 'Al₂O₃',name: 'Aluminum Oxide',         equation: '4 Al + 3 O₂ → 2 Al₂O₃',   type: 'Ionic Compound' }],
    ['Al', 'Cl', { formula: 'AlCl₃',name: 'Aluminum Chloride',      equation: '2 Al + 3 Cl₂ → 2 AlCl₃',  type: 'Covalent / Ionic' }],
    ['Al', 'N',  { formula: 'AlN',  name: 'Aluminum Nitride',       equation: '2 Al + N₂ → 2 AlN',       type: 'Covalent Network' }],

    ['Fe', 'O',  { formula: 'Fe₂O₃',name: 'Iron(III) Oxide',        equation: '4 Fe + 3 O₂ → 2 Fe₂O₃',   type: 'Ionic Compound' }],
    ['Fe', 'S',  { formula: 'FeS',  name: 'Iron(II) Sulfide',       equation: 'Fe + S → FeS',            type: 'Ionic Compound' }],
    ['Fe', 'Cl', { formula: 'FeCl₃',name: 'Iron(III) Chloride',     equation: '2 Fe + 3 Cl₂ → 2 FeCl₃',  type: 'Ionic Compound' }],

    ['Cu', 'O',  { formula: 'CuO',  name: 'Copper(II) Oxide',       equation: '2 Cu + O₂ → 2 CuO',       type: 'Ionic Compound' }],
    ['Cu', 'S',  { formula: 'CuS',  name: 'Copper(II) Sulfide',     equation: 'Cu + S → CuS',            type: 'Ionic Compound' }],
    ['Cu', 'Cl', { formula: 'CuCl₂',name: 'Copper(II) Chloride',    equation: 'Cu + Cl₂ → CuCl₂',        type: 'Ionic Compound' }],

    ['Zn', 'O',  { formula: 'ZnO',  name: 'Zinc Oxide',             equation: '2 Zn + O₂ → 2 ZnO',       type: 'Ionic Compound' }],
    ['Zn', 'S',  { formula: 'ZnS',  name: 'Zinc Sulfide',           equation: 'Zn + S → ZnS',            type: 'Ionic Compound' }],
    ['Zn', 'Cl', { formula: 'ZnCl₂',name: 'Zinc Chloride',          equation: 'Zn + Cl₂ → ZnCl₂',        type: 'Ionic Compound' }],

    ['Ag', 'S',  { formula: 'Ag₂S', name: 'Silver Sulfide (Tarnish)', equation: '2 Ag + S → Ag₂S',       type: 'Ionic Compound' }],
    ['Ag', 'Cl', { formula: 'AgCl', name: 'Silver Chloride',        equation: '2 Ag + Cl₂ → 2 AgCl',     type: 'Ionic Compound' }],

    ['Cu', 'Zn', { formula: 'Cu–Zn',name: 'Brass (Alloy)',          equation: 'Cu + Zn → Brass',         type: 'Metallic Alloy' }],
    ['Fe', 'C',  { formula: 'Fe–C', name: 'Steel (Alloy)',          equation: 'Fe + C → Steel',          type: 'Metallic Alloy' }]
  ];

  const reactionMap = new Map();
  for (const [a, b, data] of REACTIONS_LIST) {
    reactionMap.set(`${a}+${b}`, data);
    reactionMap.set(`${b}+${a}`, data);
  }

  const select1 = document.getElementById('element1');
  const select2 = document.getElementById('element2');
  const display1 = document.getElementById('display1');
  const display2 = document.getElementById('display2');
  const resultBox = document.getElementById('resultBox');
  const resultFormula = document.getElementById('resultFormula');
  const resultName = document.getElementById('resultName');
  const resultEquation = document.getElementById('resultEquation');
  const resultType = document.getElementById('resultType');
  const statusEl = document.getElementById('sandboxStatus');
  const mixBtn = document.getElementById('mixBtn');
  const resetBtn = document.getElementById('resetBtn');
  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');

  function populateSelect(selectEl) {
    selectEl.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.selected = true;
    placeholder.disabled = true;
    placeholder.textContent = 'Select element';
    selectEl.appendChild(placeholder);

    SANDBOX_GROUPS.forEach(grp => {
      const og = document.createElement('optgroup');
      og.label = grp.label;
      grp.symbols.forEach(sym => {
        const el = bySymbol[sym];
        if (!el) return;
        const opt = document.createElement('option');
        opt.value = sym;
        opt.textContent = `${el.name} (${el.symbol})`;
        og.appendChild(opt);
      });
      selectEl.appendChild(og);
    });
  }

  function updateDisplay(symbol, displayEl, defaultClass) {
    if (!symbol || !bySymbol[symbol]) {
      displayEl.className = `element-display ${defaultClass}`;
      displayEl.innerHTML = '<div class="el-num">?</div><div class="el-sym">?</div><div class="el-name">Select Element</div>';
      return;
    }
    const el = bySymbol[symbol];
    displayEl.className = `element-display cat-${el.category}`;
    displayEl.innerHTML = '';

    const num = document.createElement('div');
    num.className = 'el-num';
    num.textContent = String(el.number);
    const sym = document.createElement('div');
    sym.className = 'el-sym';
    sym.textContent = el.symbol;
    const name = document.createElement('div');
    name.className = 'el-name';
    name.textContent = el.name;

    displayEl.append(num, sym, name);
  }

  function animateBurst() {
    resultBox.classList.remove('reacting');
    void resultBox.offsetWidth; // trigger reflow
    resultBox.classList.add('reacting');

    for (let i = 0; i < 12; i++) {
      const p = document.createElement('span');
      p.className = 'reaction-particle';
      const size = 4 + Math.random() * 6;
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const dist = 45 + Math.random() * 55;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = '50%';
      p.style.top = '50%';
      p.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      p.style.setProperty('--dy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
      resultBox.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
  }

  function addHistoryEntry(s1, s2, reaction) {
    const empty = historyList.querySelector('.history-empty');
    if (empty) empty.remove();

    const item = document.createElement('div');
    item.className = 'history-item';

    const eq = document.createElement('span');
    eq.className = 'history-formula';
    eq.textContent = reaction.equation;

    const res = document.createElement('span');
    res.className = 'history-result';
    res.textContent = `${reaction.name} (${reaction.type})`;

    item.append(eq, res);
    historyList.prepend(item);

    while (historyList.children.length > 12) {
      historyList.lastElementChild.remove();
    }
  }

  function mixElements() {
    const s1 = select1.value;
    const s2 = select2.value;
    statusEl.textContent = '';

    if (!s1 || !s2) {
      statusEl.textContent = 'Please select both elements before mixing.';
      return;
    }

    const e1 = bySymbol[s1];
    const e2 = bySymbol[s2];

    if (s1 === s2) {
      const diatomic = new Set(['H', 'N', 'O', 'F', 'Cl', 'Br', 'I']);
      if (diatomic.has(s1)) {
        const sub = { formula: `${s1}₂`, name: `Diatomic ${e1.name}`, equation: `${s1} + ${s1} → ${s1}₂`, type: 'Nonpolar Covalent' };
        resultFormula.textContent = sub.formula;
        resultName.textContent = sub.name;
        resultEquation.textContent = sub.equation;
        resultType.textContent = sub.type;
        resultBox.style.background = 'linear-gradient(135deg, #117A65, #16A085)';
        addHistoryEntry(s1, s2, sub);
        animateBurst();
        return;
      }
      resultFormula.textContent = s1;
      resultName.textContent = `Pure ${e1.name}`;
      resultEquation.textContent = `${s1} + ${s1} → No new compound`;
      resultType.textContent = 'Same Element';
      resultBox.style.background = 'linear-gradient(135deg, #4b5563, #6b7280)';
      return;
    }

    const reaction = reactionMap.get(`${s1}+${s2}`);
    if (reaction) {
      resultFormula.textContent = reaction.formula;
      resultName.textContent = reaction.name;
      resultEquation.textContent = reaction.equation;
      resultType.textContent = reaction.type;

      if (reaction.type.includes('Ionic')) {
        resultBox.style.background = 'linear-gradient(135deg, #1A5276, #2980B9)';
      } else if (reaction.type.includes('Covalent')) {
        resultBox.style.background = 'linear-gradient(135deg, #117A65, #16A085)';
      } else {
        resultBox.style.background = 'linear-gradient(135deg, #7D6608, #B7950B)';
      }

      addHistoryEntry(s1, s2, reaction);
      animateBurst();
      return;
    }

    // Noble gases vs unsupported pair
    if (e1.category === 'noble' || e2.category === 'noble') {
      resultFormula.textContent = 'Inert';
      resultName.textContent = 'No reaction';
      resultEquation.textContent = `${s1} + ${s2} → No reaction`;
      resultType.textContent = 'Noble gases have full valence shells';
    } else {
      resultFormula.textContent = '—';
      resultName.textContent = 'Not in sandbox table';
      resultEquation.textContent = `${s1} + ${s2}`;
      resultType.textContent = 'Try pairing a metal with a nonmetal/halogen';
    }
    resultBox.style.background = 'linear-gradient(135deg, #3f474f, #58636e)';
  }

  function resetAll() {
    select1.selectedIndex = 0;
    select2.selectedIndex = 0;
    statusEl.textContent = '';
    updateDisplay('', display1, 'default-1');
    updateDisplay('', display2, 'default-2');
    resultFormula.textContent = '?';
    resultName.textContent = 'Choose elements';
    resultEquation.textContent = '';
    resultType.textContent = 'Ready to mix';
    resultBox.style.background = 'linear-gradient(135deg, #1A5276, #2980B9)';
  }

  populateSelect(select1);
  populateSelect(select2);

  select1.addEventListener('change', () => {
    statusEl.textContent = '';
    updateDisplay(select1.value, display1, 'default-1');
  });
  select2.addEventListener('change', () => {
    statusEl.textContent = '';
    updateDisplay(select2.value, display2, 'default-2');
  });
  mixBtn.addEventListener('click', mixElements);
  resetBtn.addEventListener('click', resetAll);
  clearHistoryBtn.addEventListener('click', () => {
    historyList.innerHTML = '<div class="history-empty">No reactions yet — select two elements and click Mix Elements.</div>';
  });
});
