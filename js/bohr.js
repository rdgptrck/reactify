// Programmatic SVG Bohr Model Renderer (accurate for all Z = 1..118)
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

  function svgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  }

  function createBohrModel(stageEl, element, categoryInfo) {
    stageEl.innerHTML = '';
    const cx = 200;
    const cy = 200;
    const shells = element.shells || [element.number];
    const shellCount = shells.length;

    const svg = svgEl('svg', {
      viewBox: '0 0 400 400',
      class: 'bohr-svg',
      role: 'img',
      'aria-label': `2D Bohr atomic model of ${element.name} showing ${element.number} electrons in ${shellCount} shell${shellCount === 1 ? '' : 's'}`
    });

    // Defs for nucleus gradient & subtle electron glow
    const defs = svgEl('defs');
    const grad = svgEl('radialGradient', { id: 'nucleusGrad', cx: '35%', cy: '35%', r: '65%' });
    grad.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': '0.45' }));
    grad.appendChild(svgEl('stop', { offset: '100%', 'stop-color': categoryInfo.color || '#3a86ff', 'stop-opacity': '1' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Dynamic radii so 1-shell and 7-shell atoms both look balanced inside 400x400
    const nucleusRadius = shellCount >= 6 ? 24 : 28;
    const innerR = nucleusRadius + (shellCount === 1 ? 58 : shellCount <= 3 ? 34 : 20);
    const outerR = shellCount === 1 ? innerR : 182;
    const step = shellCount > 1 ? (outerR - innerR) / (shellCount - 1) : 0;

    // Draw orbital rings & animated electron groups
    shells.forEach((electronCount, shellIdx) => {
      const r = innerR + step * shellIdx;

      // Static ring
      const ring = svgEl('circle', {
        cx,
        cy,
        r: r.toFixed(2),
        class: 'bohr-shell-ring'
      });
      svg.appendChild(ring);

      // Rotating group for electrons on this shell
      const duration = 9 + shellIdx * 4;
      const orbitGroup = svgEl('g', {
        class: shellIdx % 2 === 1 ? 'bohr-orbit-group reverse' : 'bohr-orbit-group',
        'data-shell': SHELL_NAMES[shellIdx] || `S${shellIdx + 1}`,
        'data-electrons': electronCount
      });
      orbitGroup.style.setProperty('--orbit-duration', `${duration}s`);

      // Electron dot radius scales down slightly on densely populated shells (18 or 32)
      const dotR = electronCount >= 28 ? 3.3 : electronCount >= 16 ? 3.8 : 4.6;

      for (let i = 0; i < electronCount; i++) {
        const angle = (2 * Math.PI * i) / electronCount - Math.PI / 2;
        const ex = cx + r * Math.cos(angle);
        const ey = cy + r * Math.sin(angle);
        const dot = svgEl('circle', {
          cx: ex.toFixed(2),
          cy: ey.toFixed(2),
          r: dotR,
          class: 'bohr-electron'
        });
        orbitGroup.appendChild(dot);
      }

      svg.appendChild(orbitGroup);
    });

    // Draw nucleus on top
    const nucGroup = svgEl('g', { class: 'bohr-nucleus' });
    const nucBase = svgEl('circle', {
      cx,
      cy,
      r: nucleusRadius,
      fill: categoryInfo.color || '#3a86ff'
    });
    const nucHighlight = svgEl('circle', {
      cx,
      cy,
      r: nucleusRadius,
      fill: 'url(#nucleusGrad)',
      stroke: 'rgba(255,255,255,0.45)',
      'stroke-width': '1.2'
    });

    const symText = svgEl('text', {
      x: cx,
      y: cy - 2,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      fill: '#ffffff',
      'font-size': nucleusRadius < 26 ? '13' : '15',
      'font-weight': '700'
    });
    symText.textContent = element.symbol;

    const numText = svgEl('text', {
      x: cx,
      y: cy + 12,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      fill: 'rgba(255,255,255,0.88)',
      'font-size': '9.5',
      'font-weight': '600'
    });
    numText.textContent = String(element.number);

    nucGroup.append(nucBase, nucHighlight, symText, numText);
    svg.appendChild(nucGroup);
    stageEl.appendChild(svg);

    // Interactive state
    let scale = 1;
    let isPaused = false;

    function applyTransform() {
      svg.style.transform = `scale(${scale.toFixed(2)})`;
    }

    return {
      toggleRotate() {
        isPaused = !isPaused;
        stageEl.classList.toggle('paused', isPaused);
        return !isPaused;
      },
      zoomIn() {
        scale = Math.min(1.6, scale + 0.15);
        applyTransform();
        return scale;
      },
      zoomOut() {
        scale = Math.max(0.65, scale - 0.15);
        applyTransform();
        return scale;
      },
      reset() {
        scale = 1;
        isPaused = false;
        stageEl.classList.remove('paused');
        applyTransform();
      },
      getElectronCount() {
        return svg.querySelectorAll('.bohr-electron').length;
      }
    };
  }

  window.ReactifyBohr = { createBohrModel, SHELL_NAMES };
})();
