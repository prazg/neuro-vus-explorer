/**
 * Interactive Anatomical Sagittal + Subcortical Cutaway Human Brain SVG
 * Renders 13 GTEx v8 Brain Regions + Thalamus [HPA / BrainSpan] (14 total).
 * Supports 3 dynamic metrics: GTEx RNA (log2 TPM+1), HPA Brain Protein, Brain eQTL/sQTL |NES|.
 * Full keyboard accessibility (<g tabindex="0" role="button">) + click selection.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== null && v !== undefined) {
      el.setAttribute(k, String(v));
    }
  }
  if (text !== null) {
    el.textContent = text;
  }
  return el;
}

function getCssColor(varName, fallback) {
  if (typeof window === 'undefined' || !document.documentElement) return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return val || fallback;
}

function isLightTheme() {
  return document.documentElement?.getAttribute('data-theme') === 'light';
}

function lerpHex(hexA, hexB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const parse = (h) => {
    const clean = h.replace('#', '');
    return [
      Number.parseInt(clean.slice(0, 2), 16),
      Number.parseInt(clean.slice(2, 4), 16),
      Number.parseInt(clean.slice(4, 6), 16),
    ];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

export function computeMetricColor(metric, datum, maxLog2) {
  const light = isLightTheme();

  if (metric === 'protein') {
    const score = datum?.hpaScore ?? 0;
    if (light) {
      return ['#e2e8f0', '#a7f3d0', '#34d399', '#047857'][score] ?? '#e2e8f0';
    }
    return ['#13223c', '#065f46', '#10b981', '#34d399'][score] ?? '#13223c';
  }

  if (metric === 'qtl') {
    const nes = Math.min(1.0, (datum?.qtlAbsNes ?? 0) / 0.85);
    return light
      ? lerpHex('#fef3c7', '#b45309', nes)
      : lerpHex('#1a2234', '#f59e0b', nes);
  }

  // Default: GTEx Brain RNA log2(TPM + 1)
  const norm = maxLog2 > 0 ? Math.min(1.0, (datum?.log2TpmPlus1 ?? 0) / maxLog2) : 0;
  return light
    ? lerpHex('#e0f2fe', '#0369a1', norm)
    : lerpHex('#10233d', '#38bdf8', norm);
}

export function formatMetricShort(metric, datum) {
  if (!datum) return '—';
  if (metric === 'protein') return datum.hpaProteinLevel ?? 'N/A';
  if (metric === 'qtl') return `|NES| ${Number(datum.qtlAbsNes ?? 0).toFixed(2)}`;
  return `${Number(datum.log2TpmPlus1 ?? 0).toFixed(1)}`;
}

// Anatomical vector geometry across viewBox 0 0 760 520
const REGION_GEOMETRY = [
  {
    name: 'Cortex',
    shape: 'path',
    attrs: {
      d: 'M140,88 C210,36 365,34 448,108 C484,142 492,226 456,282 C422,306 368,284 345,252 C332,190 290,148 212,138 C172,134 150,114 140,88 Z',
    },
    labelX: 342,
    labelY: 96,
    labelText: 'Cortex',
  },
  {
    name: 'Frontal Cortex BA9',
    shape: 'path',
    attrs: {
      d: 'M56,228 C44,162 84,104 140,88 C154,118 176,136 208,142 C170,174 148,220 142,272 C96,274 64,256 56,228 Z',
    },
    labelX: 102,
    labelY: 184,
    labelText: 'Frontal BA9',
  },
  {
    name: 'Anterior Cingulate BA24',
    shape: 'path',
    attrs: {
      d: 'M146,246 C146,184 186,144 246,144 C300,144 334,174 342,222 L308,228 C298,194 274,174 242,174 C198,174 176,204 174,248 Z',
    },
    labelX: 235,
    labelY: 162,
    labelText: 'ACC BA24',
  },
  {
    name: 'Thalamus',
    shape: 'ellipse',
    attrs: { cx: 282, cy: 244, rx: 52, ry: 31 },
    labelX: 282,
    labelY: 238,
    labelText: 'Thalamus',
    subLabel: '[HPA/BS]',
    isNonGtex: true,
  },
  {
    name: 'Hypothalamus',
    shape: 'path',
    attrs: {
      d: 'M208,266 C224,258 248,262 258,280 C258,302 238,314 214,312 C196,304 196,278 208,266 Z',
    },
    labelX: 212,
    labelY: 292,
    labelText: 'Hypothal.',
  },
  {
    name: 'Hippocampus',
    shape: 'path',
    attrs: {
      d: 'M242,326 C268,296 318,284 352,298 C362,310 348,326 322,332 C292,338 266,348 250,350 C238,348 234,336 242,326 Z',
    },
    labelX: 305,
    labelY: 319,
    labelText: 'Hippocampus',
  },
  {
    name: 'Amygdala',
    shape: 'ellipse',
    attrs: { cx: 218, cy: 342, rx: 22, ry: 17 },
    labelX: 218,
    labelY: 345,
    labelText: 'Amygdala',
  },
  {
    name: 'Substantia Nigra',
    shape: 'path',
    attrs: {
      d: 'M278,342 L318,334 C326,348 320,368 302,374 L274,366 C270,356 272,348 278,342 Z',
    },
    labelX: 297,
    labelY: 357,
    labelText: 'Sub. Nigra',
  },
  {
    name: 'Cerebellar Hemisphere',
    shape: 'path',
    attrs: {
      d: 'M348,314 C394,282 466,294 476,348 C482,396 436,432 378,426 C352,418 338,386 348,314 Z',
    },
    labelX: 422,
    labelY: 332,
    labelText: 'Cereb. Hem.',
  },
  {
    name: 'Cerebellum',
    shape: 'path',
    attrs: {
      d: 'M366,356 C388,336 430,342 436,374 C440,400 410,414 382,406 C364,398 358,372 366,356 Z',
    },
    labelX: 400,
    labelY: 381,
    labelText: 'Cerebellum',
  },
  {
    name: 'Spinal Cord C1',
    shape: 'path',
    attrs: {
      d: 'M284,380 L322,380 L330,486 L290,486 Z',
    },
    labelX: 308,
    labelY: 444,
    labelText: 'Spinal C1',
  },
  // Subcortical Basal Ganglia Cutaway (right panel)
  {
    name: 'Caudate',
    shape: 'path',
    attrs: {
      d: 'M554,118 C578,86 648,88 672,124 C676,144 654,158 634,148 C610,136 588,150 582,174 C560,178 542,146 554,118 Z',
    },
    labelX: 616,
    labelY: 120,
    labelText: 'Caudate',
  },
  {
    name: 'Putamen',
    shape: 'path',
    attrs: {
      d: 'M620,162 C658,154 704,174 704,218 C704,256 664,274 628,256 C612,238 608,184 620,162 Z',
    },
    labelX: 660,
    labelY: 214,
    labelText: 'Putamen',
  },
  {
    name: 'Nucleus Accumbens',
    shape: 'ellipse',
    attrs: { cx: 590, cy: 256, rx: 32, ry: 22 },
    labelX: 590,
    labelY: 254,
    labelText: 'NAcc',
  },
];

export function renderBrainSvgMap(container, { regions, gene, selectedRegion, metric, onSelectRegion }) {
  if (!container) return;
  container.replaceChildren();

  const exprMap = gene?.expressionByRegion ?? {};
  const maxLog2 = Math.max(
    6.0,
    ...regions.map((r) => exprMap[r.name]?.log2TpmPlus1 ?? 0)
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 760 520',
    class: 'brain-svg-map',
    role: 'img',
    'aria-label': `Interactive anatomical human brain map showing ${gene?.symbol ?? ''} expression across 13 GTEx v8 regions plus Thalamus (HPA/BrainSpan)`,
  });

  // Pattern for Thalamus [HPA / BrainSpan] visual distinction
  const defs = svgEl('defs');
  const pattern = svgEl('pattern', {
    id: 'hpa-thalamus-hatch',
    width: '8',
    height: '8',
    patternUnits: 'userSpaceOnUse',
    patternTransform: 'rotate(35)',
  });
  pattern.appendChild(
    svgEl('line', {
      x1: '0',
      y1: '0',
      x2: '0',
      y2: '8',
      stroke: isLightTheme() ? 'rgba(15, 23, 42, 0.25)' : 'rgba(241, 245, 249, 0.28)',
      'stroke-width': '2',
    })
  );
  defs.appendChild(pattern);
  svg.appendChild(defs);

  // Subtle anatomical cranial framing & pons/midbrain connector silhouette
  const bgCard = svgEl('rect', {
    x: '12',
    y: '12',
    width: '736',
    height: '496',
    rx: '14',
    fill: isLightTheme() ? '#f8fafc' : '#091221',
    stroke: getCssColor('--border-subtle', '#1b2d48'),
    'stroke-width': '1.5',
  });
  svg.appendChild(bgCard);

  // Sagittal Title & Subcortical Cutaway Panel Frame
  svg.appendChild(
    svgEl(
      'text',
      {
        x: '28',
        y: '38',
        class: 'svg-panel-title',
        fill: getCssColor('--text-muted', '#94a3b8'),
      },
      'MIDSAGITTAL & TEMPORO-LIMBIC VIEW (11 REGIONS)'
    )
  );

  const cutawayBox = svgEl('rect', {
    x: '518',
    y: '54',
    width: '214',
    height: '250',
    rx: '12',
    fill: isLightTheme() ? '#eef2f7' : '#0e192d',
    stroke: getCssColor('--border-strong', '#2b456e'),
    'stroke-width': '1.2',
  });
  svg.appendChild(cutawayBox);

  svg.appendChild(
    svgEl(
      'text',
      {
        x: '625',
        y: '78',
        'text-anchor': 'middle',
        class: 'svg-panel-title',
        fill: getCssColor('--text-muted', '#94a3b8'),
      },
      'BASAL GANGLIA CUTAWAY'
    )
  );

  // Non-interactive Brainstem / Corpus Callosum anatomical guides for spatial orientation
  svg.appendChild(
    svgEl('path', {
      d: 'M180,238 C196,190 278,184 316,216 C284,210 218,214 192,246 Z',
      fill: isLightTheme() ? '#cbd5e1' : '#1b2d48',
      opacity: '0.65',
    })
  );
  svg.appendChild(
    svgEl('path', {
      d: 'M272,300 L330,300 L334,382 L278,382 Z',
      fill: isLightTheme() ? '#cbd5e1' : '#16253e',
      opacity: '0.5',
    })
  );

  // Render all 14 selectable anatomical structures
  const regionsByName = new Map(regions.map((r) => [r.name, r]));

  for (const geom of REGION_GEOMETRY) {
    const regMeta = regionsByName.get(geom.name);
    const datum = exprMap[geom.name];
    const isSelected = selectedRegion === geom.name;
    const fill = computeMetricColor(metric, datum, maxLog2);
    const shortVal = formatMetricShort(metric, datum);
    const sourceTag = regMeta?.isGtex ? 'GTEx v8' : 'HPA / BrainSpan';

    const group = svgEl('g', {
      class: `brain-region-node${isSelected ? ' is-selected' : ''}${geom.isNonGtex ? ' is-non-gtex' : ''}`,
      tabindex: '0',
      role: 'button',
      'data-region': geom.name,
      'aria-pressed': isSelected ? 'true' : 'false',
      'aria-label': `${geom.name} (${sourceTag}): ${datum ? `${datum.rnaTpm} TPM, HPA Protein ${datum.hpaProteinLevel}, ${datum.qtlType} |NES| ${datum.qtlAbsNes}` : 'Select region'}`,
    });

    const title = svgEl('title', {}, `${geom.name} [${sourceTag}] — ${shortVal}`);
    group.appendChild(title);

    const strokeColor = isSelected
      ? getCssColor('--accent-amber', '#f59e0b')
      : isLightTheme()
        ? '#0f172a'
        : '#cbd5e1';

    const shapeEl = svgEl(geom.shape, {
      ...geom.attrs,
      fill,
      stroke: strokeColor,
      'stroke-width': isSelected ? '3.4' : geom.isNonGtex ? '2.2' : '1.5',
      'stroke-dasharray': geom.isNonGtex ? '5,3' : null,
    });
    group.appendChild(shapeEl);

    if (geom.isNonGtex) {
      const hatchOverlay = svgEl(geom.shape, {
        ...geom.attrs,
        fill: 'url(#hpa-thalamus-hatch)',
        'pointer-events': 'none',
      });
      group.appendChild(hatchOverlay);
    }

    // Crisp pill backdrop for region label readability
    const labelColor = isLightTheme() ? '#0b1324' : '#f8fafc';
    const textShadowBg = isLightTheme() ? 'rgba(255,255,255,0.85)' : 'rgba(7,13,24,0.82)';

    const labelBg = svgEl('rect', {
      x: geom.labelX - 42,
      y: geom.labelY - 12,
      width: 84,
      height: geom.subLabel ? 27 : 22,
      rx: '5',
      fill: textShadowBg,
      'pointer-events': 'none',
    });
    group.appendChild(labelBg);

    const lbl = svgEl(
      'text',
      {
        x: geom.labelX,
        y: geom.labelY - 1,
        'text-anchor': 'middle',
        class: 'svg-region-label',
        fill: labelColor,
        'pointer-events': 'none',
      },
      geom.labelText
    );
    group.appendChild(lbl);

    const valLbl = svgEl(
      'text',
      {
        x: geom.labelX,
        y: geom.labelY + 9,
        'text-anchor': 'middle',
        class: 'svg-region-value',
        fill: isSelected ? getCssColor('--accent-amber', '#f59e0b') : getCssColor('--accent-cyan', '#38bdf8'),
        'pointer-events': 'none',
      },
      geom.subLabel ? `${shortVal} · HPA` : shortVal
    );
    group.appendChild(valLbl);

    const trigger = () => {
      if (typeof onSelectRegion === 'function') {
        onSelectRegion(geom.name);
      }
    };
    group.addEventListener('click', trigger);
    group.addEventListener('keydown', (evt) => {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        trigger();
      }
    });

    svg.appendChild(group);
  }

  // Right-bottom Callout Note & Legend inside SVG
  const noteBox = svgEl('rect', {
    x: '518',
    y: '322',
    width: '214',
    height: '164',
    rx: '12',
    fill: isLightTheme() ? '#eef2f7' : '#0e192d',
    stroke: getCssColor('--border-subtle', '#1b2d48'),
    'stroke-width': '1.2',
  });
  svg.appendChild(noteBox);

  const noteLines = [
    ['Atlas Coverage (14 Regions)', 344, true],
    ['• 13 Regions: GTEx v8 RNA & QTL', 366, false],
    ['• Thalamus (hatched): HPA Brain', 386, false],
    ['  Atlas & BrainSpan RNA-seq', 402, false],
    ['• Click or press Enter on any', 426, false],
    ['  structure to inspect cell/QTL', 442, false],
    [`Active: ${selectedRegion}`, 468, true],
  ];
  for (const [lineText, yPos, isBold] of noteLines) {
    svg.appendChild(
      svgEl(
        'text',
        {
          x: '532',
          y: String(yPos),
          class: isBold ? 'svg-legend-title' : 'svg-legend-copy',
          fill: isBold
            ? getCssColor('--text-primary', '#f1f5f9')
            : getCssColor('--text-secondary', '#cbd5e1'),
        },
        lineText
      )
    );
  }

  container.appendChild(svg);
}
