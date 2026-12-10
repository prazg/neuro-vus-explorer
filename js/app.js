/**
 * NeuroVUS-Explorer — Main Browser Observatory Controller
 * Zero-build native ES module orchestrator.
 */

import { NEURO_VUS_DATA } from './neuroData.js';
import {
  resolveOmniboxQuery,
  evaluateSqlFilter,
  variantsToTsv,
  generateMarkdownTriageReport,
} from './variantParser.js';
import { renderBrainSvgMap } from './brainSvgMap.js';
import { renderDevTrajectoryPlot, TRAJECTORY_SERIES_META } from './devTrajectoryPlot.js';

const THEME_STORAGE_KEY = 'neurovus.v1.theme';

const genesBySymbol = new Map(NEURO_VUS_DATA.genes.map((g) => [g.symbol, g]));
const domainsById = new Map(NEURO_VUS_DATA.domains.map((d) => [d.id, d]));

const state = {
  activeDomainId: 'all',
  activeGeneSymbol: 'MTOR',
  activeVariantId: 'var-mtor-s2215f',
  parsedCoord: null,
  resolutionMessage: 'Initialized with flagship brain-mosaic FCD II hotspot MTOR p.Ser2215Phe (chr1:11124516:G>A).',
  resolutionWarn: false,
  selectedRegion: 'Frontal Cortex BA9',
  brainMetric: 'rna',
  activeStageIndex: 1,
  sqlText: '',
  domainFilter: 'all',
  sigFilter: 'all',
};

const dom = {
  themeToggle: document.getElementById('theme-toggle'),
  themeToggleLabel: document.getElementById('theme-toggle-label'),
  syncStatusBadge: document.getElementById('sync-status-badge'),
  suiteAppsDropdown: document.getElementById('suite-apps-dropdown'),
  omniboxForm: document.getElementById('omnibox-form'),
  omniboxInput: document.getElementById('omnibox-input'),
  omniboxSubmit: document.getElementById('omnibox-submit'),
  omniboxClear: document.getElementById('omnibox-clear'),
  omniboxExamples: document.getElementById('omnibox-examples'),
  domainPresets: document.getElementById('domain-presets'),
  geneSelect: document.getElementById('gene-select'),
  variantSelect: document.getElementById('variant-select'),
  resolutionBanner: document.getElementById('resolution-banner'),
  activeTargetSummary: document.getElementById('active-target-summary'),
  printReportSummary: document.getElementById('print-report-summary'),
  metricGtexRna: document.getElementById('metric-gtex-rna'),
  metricHpaProtein: document.getElementById('metric-hpa-protein'),
  metricQtlNes: document.getElementById('metric-qtl-nes'),
  brainSvgContainer: document.getElementById('brain-svg-container'),
  brainLegend: document.getElementById('brain-legend'),
  regionInspector: document.getElementById('region-inspector'),
  regionRankingList: document.getElementById('region-ranking-list'),
  hpaCellPanel: document.getElementById('hpa-cell-panel'),
  peakEpochBadge: document.getElementById('peak-epoch-badge'),
  trajectoryClinicalNote: document.getElementById('trajectory-clinical-note'),
  trajectoryLegend: document.getElementById('trajectory-legend'),
  trajectorySvgContainer: document.getElementById('trajectory-svg-container'),
  stageInspector: document.getElementById('stage-inspector'),
  constraintTriageCard: document.getElementById('constraint-triage-card'),
  mosaicAlertBox: document.getElementById('mosaic-alert-box'),
  qtlCard: document.getElementById('qtl-card'),
  activeVariantCard: document.getElementById('active-variant-card'),
  sqlFilterForm: document.getElementById('sql-filter-form'),
  sqlFilterInput: document.getElementById('sql-filter-input'),
  sqlRunBtn: document.getElementById('sql-run-btn'),
  sqlResetBtn: document.getElementById('sql-reset-btn'),
  sqlPresets: document.getElementById('sql-presets'),
  catalogDomainFilter: document.getElementById('catalog-domain-filter'),
  catalogSigFilter: document.getElementById('catalog-sig-filter'),
  sqlStatusBanner: document.getElementById('sql-status-banner'),
  catalogCountBadge: document.getElementById('catalog-count-badge'),
  variantsTableBody: document.getElementById('variants-table-body'),
  exportTsvBtn: document.getElementById('export-tsv-btn'),
  exportJsonBtn: document.getElementById('export-json-btn'),
  exportMdBtn: document.getElementById('export-md-btn'),
  copyMdBtn: document.getElementById('copy-md-btn'),
  printReportBtn: document.getElementById('print-report-btn'),
  triageReportPreview: document.getElementById('triage-report-preview'),
  referencesGrid: document.getElementById('references-grid'),
};

function clearAndAppend(el, ...nodes) {
  if (!el) return;
  el.replaceChildren(...nodes);
}

function el(tag, attrs = {}, text = null) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    if (k === 'className') {
      node.className = String(v);
    } else {
      node.setAttribute(k, String(v));
    }
  }
  if (text !== null) node.textContent = String(text);
  return node;
}

function getActiveGene() {
  return genesBySymbol.get(state.activeGeneSymbol) ?? NEURO_VUS_DATA.genes[0];
}

function getActiveVariant() {
  if (!state.activeVariantId) return null;
  return NEURO_VUS_DATA.variants.find((v) => v.id === state.activeVariantId) ?? null;
}

function getFilteredCatalogVariants() {
  const sqlRes = evaluateSqlFilter(state.sqlText, NEURO_VUS_DATA);
  let rows = sqlRes.ok ? sqlRes.rows : [...NEURO_VUS_DATA.variants];

  if (state.domainFilter !== 'all') {
    rows = rows.filter((v) => {
      const g = genesBySymbol.get(v.gene);
      return (
        v.domainId === state.domainFilter ||
        g?.domainId === state.domainFilter ||
        (g?.secondaryDomains ?? []).includes(state.domainFilter)
      );
    });
  }

  if (state.sigFilter !== 'all') {
    rows = rows.filter((v) => {
      const sig = v.clinicalSignificance.toLowerCase();
      if (state.sigFilter === 'pathogenic') return sig.includes('pathogenic');
      if (state.sigFilter === 'vus') return sig.includes('uncertain') || sig.includes('vus');
      if (state.sigFilter === 'benign') return sig.includes('benign') || sig.includes('pseudodeficiency');
      return true;
    });
  }

  return { sqlRes, rows };
}

// ---------------------------------------------------------------------------
// Theme & Service Worker
// ---------------------------------------------------------------------------

function syncThemeUi() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const isLight = current === 'light';
  if (dom.themeToggle) {
    dom.themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  }
  if (dom.themeToggleLabel) {
    dom.themeToggleLabel.textContent = isLight ? 'Dark Mode' : 'Light Mode';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (_err) {
    // Ignore storage quota / privacy mode failures
  }
  syncThemeUi();
  renderAnatomySection();
  renderTrajectorySection();
}

function registerServiceWorker() {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').then(attachSwUpdateToast).catch(() => {
      // Non-blocking fallback if SW registration is unavailable
    });
  }
}

// ---------------------------------------------------------------------------
// Rendering Functions
// ---------------------------------------------------------------------------

function renderDomainPresets() {
  if (!dom.domainPresets) return;
  const buttons = [];

  const allCountGenes = NEURO_VUS_DATA.genes.length;
  const allCountVars = NEURO_VUS_DATA.variants.length;
  const allBtn = el('button', {
    type: 'button',
    className: `preset-btn${state.activeDomainId === 'all' ? ' is-active' : ''}`,
    'aria-pressed': state.activeDomainId === 'all' ? 'true' : 'false',
  });
  allBtn.appendChild(el('span', { className: 'preset-btn-title' }, 'All Domains'));
  allBtn.appendChild(el('span', { className: 'preset-btn-meta' }, `${allCountGenes} Genes · ${allCountVars} Variants`));
  allBtn.addEventListener('click', () => {
    state.activeDomainId = 'all';
    state.domainFilter = 'all';
    if (dom.catalogDomainFilter) dom.catalogDomainFilter.value = 'all';
    renderAll();
  });
  buttons.push(allBtn);

  for (const domain of NEURO_VUS_DATA.domains) {
    const matchingGenes = NEURO_VUS_DATA.genes.filter(
      (g) => g.domainId === domain.id || (g.secondaryDomains ?? []).includes(domain.id)
    );
    const btn = el('button', {
      type: 'button',
      className: `preset-btn${state.activeDomainId === domain.id ? ' is-active' : ''}`,
      'aria-pressed': state.activeDomainId === domain.id ? 'true' : 'false',
    });
    btn.appendChild(el('span', { className: 'preset-btn-title' }, domain.name));
    btn.appendChild(
      el('span', { className: 'preset-btn-meta' }, matchingGenes.map((g) => g.symbol).join(' · '))
    );
    btn.addEventListener('click', () => {
      state.activeDomainId = domain.id;
      state.activeGeneSymbol = domain.flagshipGene;
      state.activeVariantId = domain.flagshipVariantId;
      state.parsedCoord = null;
      state.domainFilter = domain.id;
      if (dom.catalogDomainFilter) dom.catalogDomainFilter.value = domain.id;
      state.resolutionWarn = false;
      state.resolutionMessage = `Preset "${domain.name}" active: ${domain.description}`;
      focusTopRegionForGene(getActiveGene());
      renderAll();
    });
    buttons.push(btn);
  }

  clearAndAppend(dom.domainPresets, ...buttons);
}

function renderSelectors() {
  if (!dom.geneSelect || !dom.variantSelect) return;

  const visibleGenes =
    state.activeDomainId === 'all'
      ? NEURO_VUS_DATA.genes
      : NEURO_VUS_DATA.genes.filter(
          (g) => g.domainId === state.activeDomainId || (g.secondaryDomains ?? []).includes(state.activeDomainId)
        );

  const geneOptions = visibleGenes.map((g) =>
    el(
      'option',
      { value: g.symbol },
      `${g.symbol} — ${g.phenotype.split('(')[0].trim()} (${g.chrom})`
    )
  );
  clearAndAppend(dom.geneSelect, ...geneOptions);
  if (visibleGenes.some((g) => g.symbol === state.activeGeneSymbol)) {
    dom.geneSelect.value = state.activeGeneSymbol;
  } else if (visibleGenes.length > 0) {
    state.activeGeneSymbol = visibleGenes[0].symbol;
    dom.geneSelect.value = state.activeGeneSymbol;
  }

  const geneVariants = NEURO_VUS_DATA.variants.filter((v) => v.gene === state.activeGeneSymbol);
  const varOptions = [
    el('option', { value: '' }, `${state.activeGeneSymbol} — Gene-Level / Novel Locus View`),
    ...geneVariants.map((v) =>
      el('option', { value: v.id }, `${v.hgvsP} (${v.hgvsC}) · ${v.clinicalSignificance}`)
    ),
  ];
  clearAndAppend(dom.variantSelect, ...varOptions);
  dom.variantSelect.value = state.activeVariantId ?? '';
}

function renderResolutionAndSummary() {
  const gene = getActiveGene();
  const variant = getActiveVariant();

  if (dom.resolutionBanner) {
    dom.resolutionBanner.className = `resolution-banner${state.resolutionWarn ? ' is-warn' : ''}`;
    dom.resolutionBanner.textContent = state.resolutionMessage;
  }

  if (dom.activeTargetSummary && gene) {
    const pills = [
      el('span', { className: 'pill pill-cyan' }, `${gene.symbol} (${gene.chrom}:${gene.start.toLocaleString()}–${gene.end.toLocaleString()}, ${gene.strand})`),
      el('span', { className: 'pill pill-emerald' }, gene.transcript),
      el('span', { className: 'pill pill-amber' }, `pLI ${gene.constraint.pli.toFixed(2)} · LOEUF ${gene.constraint.loeuf.toFixed(2)}`),
      el('span', { className: 'pill pill-rose' }, gene.mosaicism.caveatBadge),
    ];
    if (variant) {
      pills.push(el('span', { className: 'pill pill-cyan' }, `${variant.hgvsP} · ${variant.clinicalSignificance}`));
    } else if (state.parsedCoord) {
      pills.push(el('span', { className: 'pill pill-amber' }, `Novel Locus: ${state.parsedCoord.formatted}`));
    }
    clearAndAppend(dom.activeTargetSummary, ...pills);
  }

  if (dom.printReportSummary && gene) {
    clearAndAppend(
      dom.printReportSummary,
      el('strong', {}, `NeuroVUS-Explorer Printable Triage Summary — ${gene.symbol}`),
      el('div', {}, `Phenotype: ${gene.phenotype} | GRCh38: ${gene.chrom}:${gene.start}-${gene.end} (${gene.strand}) | ${gene.transcript}`),
      el(
        'div',
        {},
        variant
          ? `Variant: ${variant.hgvsP} (${variant.hgvsC}, ${variant.grch38Coord}) | ClinVar: ${variant.clinicalSignificance} (${variant.reviewStars}/4 stars)`
          : `Gene-level triage${state.parsedCoord ? ` for novel locus ${state.parsedCoord.formatted}` : ''}`
      ),
      el('div', {}, `Non-SaMD Research Use Only · Zero PHI · Last Synced: ${NEURO_VUS_DATA.metadata.lastSyncedDisplay}`)
    );
  }
}

function focusTopRegionForGene(gene) {
  if (!gene) return;
  let bestName = 'Frontal Cortex BA9';
  let bestVal = -1;
  for (const reg of NEURO_VUS_DATA.brainRegions) {
    const val = gene.expressionByRegion?.[reg.name]?.log2TpmPlus1 ?? 0;
    if (val > bestVal) {
      bestVal = val;
      bestName = reg.name;
    }
  }
  state.selectedRegion = bestName;
}

function renderAnatomySection() {
  const gene = getActiveGene();
  if (!gene) return;

  // Update metric switcher button states
  const metricButtons = [
    [dom.metricGtexRna, 'rna'],
    [dom.metricHpaProtein, 'protein'],
    [dom.metricQtlNes, 'qtl'],
  ];
  for (const [btn, key] of metricButtons) {
    if (!btn) continue;
    const active = state.brainMetric === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  renderBrainSvgMap(dom.brainSvgContainer, {
    regions: NEURO_VUS_DATA.brainRegions,
    gene,
    selectedRegion: state.selectedRegion,
    metric: state.brainMetric,
    onSelectRegion: (regionName) => {
      state.selectedRegion = regionName;
      renderAnatomySection();
    },
  });

  if (dom.brainLegend) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    let grad = '';
    let label = '';
    if (state.brainMetric === 'protein') {
      grad = isLight ? 'linear-gradient(90deg,#e2e8f0,#047857)' : 'linear-gradient(90deg,#13223c,#34d399)';
      label = 'HPA Protein: Not detected -> High';
    } else if (state.brainMetric === 'qtl') {
      grad = isLight ? 'linear-gradient(90deg,#fef3c7,#b45309)' : 'linear-gradient(90deg,#1a2234,#f59e0b)';
      label = 'GTEx Brain eQTL / sQTL |NES|: 0.0 -> 0.85';
    } else {
      grad = isLight ? 'linear-gradient(90deg,#e0f2fe,#0369a1)' : 'linear-gradient(90deg,#10233d,#38bdf8)';
      label = 'RNA Abundance: 0 -> Max log2(TPM + 1)';
    }
    const bar = el('span', { className: 'legend-gradient-bar' });
    bar.style.background = grad;
    clearAndAppend(
      dom.brainLegend,
      el('span', {}, label),
      bar,
      el('span', { className: 'pill pill-amber' }, 'Hatched Thalamus = HPA / BrainSpan (non-GTEx)')
    );
  }

  // Region Inspector Card
  const regMeta =
    NEURO_VUS_DATA.brainRegions.find((r) => r.name === state.selectedRegion) ??
    NEURO_VUS_DATA.brainRegions[0];
  const datum = gene.expressionByRegion?.[regMeta.name];

  if (dom.regionInspector && datum) {
    const title = el('h3', { className: 'card-title' });
    title.appendChild(el('span', {}, regMeta.name));
    title.appendChild(
      el(
        'span',
        { className: `pill ${regMeta.isGtex ? 'pill-cyan' : 'pill-amber'}` },
        regMeta.source
      )
    );

    const grid = el('div', { className: 'region-stat-grid' });
    const stats = [
      ['RNA Expression', `${datum.rnaTpm} TPM`],
      ['log2(TPM + 1)', `${datum.log2TpmPlus1}`],
      ['HPA Protein (IHC)', `${datum.hpaProteinLevel}`],
      [`Brain ${datum.qtlType} |NES|`, `${datum.qtlAbsNes.toFixed(2)}`],
    ];
    for (const [lbl, val] of stats) {
      const box = el('div', { className: 'stat-box' });
      box.appendChild(el('div', { className: 'stat-box-label' }, lbl));
      box.appendChild(el('div', { className: 'stat-box-val' }, val));
      grid.appendChild(box);
    }

    const notes = el('p', { className: 'section-desc' }, regMeta.anatomicalNotes);
    const metaTag = el(
      'div',
      { className: 'chip-row-label', style: 'margin-top: 0.45rem;' },
      regMeta.isGtex
        ? `GTEx v8 Tissue ID: ${regMeta.gtexTissueId}`
        : regMeta.anatomicalNotes
    );

    clearAndAppend(
      dom.regionInspector,
      title,
      grid,
      notes,
      regMeta.isGtex ? metaTag : el('span')
    );
  }

  // Ranked 14-Region List
  if (dom.regionRankingList) {
    const metricVal = (r) => {
      const d = gene.expressionByRegion?.[r.name];
      if (!d) return 0;
      if (state.brainMetric === 'protein') return d.hpaScore;
      if (state.brainMetric === 'qtl') return d.qtlAbsNes;
      return d.log2TpmPlus1;
    };
    const sorted = [...NEURO_VUS_DATA.brainRegions].sort((a, b) => metricVal(b) - metricVal(a));
    const maxMetric = Math.max(1, ...sorted.map(metricVal));

    const rows = sorted.map((r) => {
      const d = gene.expressionByRegion[r.name];
      const val = metricVal(r);
      const pct = Math.max(4, Math.round((val / maxMetric) * 100));
      const rowBtn = el('button', {
        type: 'button',
        className: `region-rank-row${r.name === state.selectedRegion ? ' is-selected' : ''}`,
      });
      rowBtn.appendChild(
        el('span', {}, r.isGtex ? r.name : `${r.name} [HPA/BS]`)
      );
      const track = el('span', { className: 'region-bar-track' });
      const fill = el('span', { className: 'region-bar-fill' });
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      rowBtn.appendChild(track);
      rowBtn.appendChild(
        el(
          'span',
          { style: 'font-family: var(--font-mono); text-align: right;' },
          state.brainMetric === 'protein'
            ? d.hpaProteinLevel
            : state.brainMetric === 'qtl'
              ? d.qtlAbsNes.toFixed(2)
              : `${d.rnaTpm}`
        )
      );
      rowBtn.addEventListener('click', () => {
        state.selectedRegion = r.name;
        renderAnatomySection();
      });
      return rowBtn;
    });
    clearAndAppend(dom.regionRankingList, ...rows);
  }

  // HPA Cell-Type Specificity Card
  if (dom.hpaCellPanel) {
    const hpa = gene.hpaCellSpecificity ?? {};
    const title = el('h3', { className: 'card-title' });
    title.appendChild(el('span', {}, 'HPA Brain Cellular Specificity'));
    title.appendChild(el('span', { className: 'pill pill-emerald' }, hpa.reliability ?? 'HPA Brain Atlas'));

    const chips = el('div', { className: 'chip-row', style: 'margin-bottom: 0.65rem;' });
    for (const ct of hpa.enrichedCellTypes ?? []) {
      chips.appendChild(el('span', { className: 'pill pill-cyan' }, ct));
    }

    clearAndAppend(
      dom.hpaCellPanel,
      title,
      chips,
      el('p', { className: 'section-desc', style: 'margin-bottom: 0.4rem;' }, hpa.immunohistochemistryNote ?? ''),
      el('div', { className: 'chip-row-label' }, hpa.regionalProteinSummary ?? '')
    );
  }
}

function renderTrajectorySection() {
  const gene = getActiveGene();
  if (!gene) return;
  const traj = gene.brainSpanTrajectory;

  if (dom.peakEpochBadge) {
    dom.peakEpochBadge.textContent = `Peak Vulnerability: ${traj.peakVulnerabilityEpoch}`;
  }
  if (dom.trajectoryClinicalNote) {
    dom.trajectoryClinicalNote.textContent = traj.clinicalTrajectoryNote;
  }

  if (dom.trajectoryLegend) {
    const items = TRAJECTORY_SERIES_META.map((m) => {
      const item = el('span', { className: 'legend-item' });
      const swatch = el('span', { className: 'legend-swatch' });
      swatch.style.background = `var(${m.cssVar})`;
      item.appendChild(swatch);
      item.appendChild(el('span', {}, `${m.label}${m.dash ? ' (patterned)' : ' (solid)'}`));
      return item;
    });
    clearAndAppend(dom.trajectoryLegend, ...items);
  }

  renderDevTrajectoryPlot(dom.trajectorySvgContainer, {
    stages: NEURO_VUS_DATA.developmentalStages,
    gene,
    activeStageIndex: state.activeStageIndex,
    onSelectStage: (idx) => {
      state.activeStageIndex = idx;
      renderTrajectorySection();
    },
  });

  if (dom.stageInspector) {
    const stage = NEURO_VUS_DATA.developmentalStages[state.activeStageIndex] ?? NEURO_VUS_DATA.developmentalStages[0];
    const boxes = TRAJECTORY_SERIES_META.map((m) => {
      const val = traj.series?.[m.key]?.[state.activeStageIndex] ?? 0;
      const box = el('div', { className: 'stat-box' });
      box.appendChild(el('div', { className: 'stat-box-label' }, `${m.label} @ ${stage.label}`));
      box.appendChild(el('div', { className: 'stat-box-val' }, `${val.toFixed(1)} log2(RPKM+1)`));
      return box;
    });
    clearAndAppend(dom.stageInspector, ...boxes);
  }
}

function renderTriageSection() {
  const gene = getActiveGene();
  const variant = getActiveVariant();
  if (!gene) return;

  if (dom.constraintTriageCard) {
    const gauges = el('div', { className: 'constraint-gauges' });
    const metrics = [
      ['gnomAD pLI', gene.constraint.pli.toFixed(2), gene.constraint.pli >= 0.9 ? 'Extreme LoF Intolerance' : 'Moderate / Recessive'],
      ['LOEUF', gene.constraint.loeuf.toFixed(2), gene.constraint.loeuf < 0.35 ? 'Constrained (< 0.35)' : 'Tolerant / Gain-of-Fx'],
      ['Missense Z', gene.constraint.misZ.toFixed(2), gene.constraint.misZ >= 3.0 ? 'Missense Constrained' : 'Regional Domain Effect'],
    ];
    for (const [lbl, val, sub] of metrics) {
      const box = el('div', { className: 'stat-box' });
      box.appendChild(el('div', { className: 'stat-box-label' }, lbl));
      box.appendChild(el('div', { className: 'stat-box-val' }, val));
      box.appendChild(el('div', { className: 'chip-row-label' }, sub));
      gauges.appendChild(box);
    }

    const kv = el('div', { className: 'kv-list', style: 'margin-bottom: 0.9rem;' });
    const rows = [
      ['GRCh38 Interval', `${gene.chrom}:${gene.start.toLocaleString()}–${gene.end.toLocaleString()} (${gene.strand} strand)`],
      ['RefSeq / Ensembl', `${gene.transcript} · ${gene.ensemblId}`],
      ['Inheritance', gene.inheritance],
      ['Pathomechanism', gene.mechanism],
    ];
    for (const [k, v] of rows) {
      const r = el('div', { className: 'kv-row' });
      r.appendChild(el('span', { className: 'kv-label' }, k));
      r.appendChild(el('span', { className: 'kv-val' }, v));
      kv.appendChild(r);
    }

    clearAndAppend(
      dom.constraintTriageCard,
      gauges,
      kv,
      el('p', { className: 'section-desc', style: 'margin-bottom: 0.9rem;' }, gene.constraint.interpretation)
    );
  }

  if (dom.mosaicAlertBox) {
    const isCrit = gene.mosaicism.isMosaicRelevant || gene.symbol === 'ARSA' || gene.symbol === 'SCN1A';
    dom.mosaicAlertBox.className = `mosaic-alert-box${isCrit ? ' is-critical' : ''}`;
    clearAndAppend(
      dom.mosaicAlertBox,
      el('strong', {}, `[${gene.mosaicism.caveatBadge}] Triage Alert · Expected Tissue/Blood VAF: ${gene.mosaicism.bloodVafExpectation}`),
      el('p', { style: 'margin: 0.4rem 0 0;' }, gene.mosaicism.triageAlert)
    );
  }

  if (dom.qtlCard) {
    const qtl = gene.qtlColocalization;
    const title = el('h3', { className: 'card-title' });
    title.appendChild(el('span', {}, 'Brain eQTL & sQTL Colocalization (GTEx v8)'));
    title.appendChild(
      el(
        'span',
        { className: `pill ${Math.abs(qtl.sqtlNes) >= 0.4 ? 'pill-amber' : 'pill-cyan'}` },
        Math.abs(qtl.sqtlNes) >= 0.4 ? 'Strong Brain sQTL Locus' : 'Cis-QTL Context'
      )
    );

    const kv = el('div', { className: 'kv-list', style: 'margin-bottom: 0.7rem;' });
    const rows = [
      ['Lead Brain eQTL', `${qtl.leadEqtlTissue}`],
      ['eQTL Variant / NES', `${qtl.leadEqtlSnp} (NES = ${qtl.eqtlNes}, p = ${qtl.eqtlPval})`],
      ['Lead Brain sQTL', `${qtl.leadSqtlTissue}`],
      ['sQTL Details / |NES|', `${qtl.leadSqtlDetails} (|NES| = ${qtl.sqtlNes})`],
    ];
    for (const [k, v] of rows) {
      const r = el('div', { className: 'kv-row' });
      r.appendChild(el('span', { className: 'kv-label' }, k));
      r.appendChild(el('span', { className: 'kv-val' }, v));
      kv.appendChild(r);
    }

    clearAndAppend(
      dom.qtlCard,
      title,
      kv,
      el('p', { className: 'section-desc' }, qtl.interpretation)
    );
  }

  if (dom.activeVariantCard) {
    const title = el('h3', { className: 'card-title' });
    title.appendChild(el('span', {}, variant ? `Active Variant: ${variant.gene} ${variant.hgvsP}` : `Active Gene Locus: ${gene.symbol}`));
    if (variant) {
      const sigLower = variant.clinicalSignificance.toLowerCase();
      const pillClass = sigLower.includes('benign')
        ? 'pill-emerald'
        : sigLower.includes('vus') || sigLower.includes('uncertain')
          ? 'pill-amber'
          : 'pill-rose';
      title.appendChild(el('span', { className: `pill ${pillClass}` }, variant.clinicalSignificance));

      const kv = el('div', { className: 'kv-list', style: 'margin-bottom: 0.7rem;' });
      const starsStr = `${'★'.repeat(variant.reviewStars)}${'☆'.repeat(4 - variant.reviewStars)} (${variant.reviewStars}/4)`;
      const rows = [
        ['GRCh38 Coordinate', variant.grch38Coord],
        ['HGVS cDNA / Protein', `${variant.transcript}:${variant.hgvsC} (${variant.hgvsP})`],
        ['dbSNP / ClinVar ID', `${variant.rsid || 'Private/Somatic'} · ClinVar VCV/ID ${variant.clinvarVariationId || 'N/A'}`],
        ['Review Status', `${starsStr} — ${variant.reviewStatus}`],
        ['VAF / Mosaic Flag', `${variant.isMosaic ? 'MOSAIC RELEVANT · ' : ''}${variant.vafRange}`],
        ['QTL / Functional Signal', variant.qtlSignal],
      ];
      for (const [k, v] of rows) {
        const r = el('div', { className: 'kv-row' });
        r.appendChild(el('span', { className: 'kv-label' }, k));
        r.appendChild(el('span', { className: 'kv-val' }, v));
        kv.appendChild(r);
      }

      const linksRow = el('div', { className: 'chip-row', style: 'margin-top: 0.65rem;' });
      const clinvarHref = variant.clinvarVariationId
        ? `https://www.ncbi.nlm.nih.gov/clinvar/variation/${variant.clinvarVariationId}/`
        : `https://www.ncbi.nlm.nih.gov/clinvar/?term=${encodeURIComponent(`${variant.gene} ${variant.hgvsP}`)}`;
      linksRow.appendChild(
        el('a', { href: clinvarHref, target: '_blank', rel: 'noopener noreferrer', className: 'chip-btn' }, 'ClinVar Record ↗')
      );
      linksRow.appendChild(
        el(
          'a',
          {
            href: `https://gnomad.broadinstitute.org/gene/${gene.ensemblId}?dataset=gnomad_r4`,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'chip-btn',
          },
          'gnomAD v4 Gene ↗'
        )
      );
      linksRow.appendChild(
        el(
          'a',
          {
            href: `https://gtexportal.org/home/gene/${gene.symbol}`,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'chip-btn',
          },
          'GTEx Portal ↗'
        )
      );

      clearAndAppend(
        dom.activeVariantCard,
        title,
        kv,
        el('p', { className: 'section-desc' }, variant.clinicalNote),
        linksRow
      );
    } else {
      title.appendChild(el('span', { className: 'pill pill-cyan' }, 'Gene Interval Mode'));
      const desc = state.parsedCoord
        ? `Novel GRCh38 coordinate ${state.parsedCoord.formatted} mapped within ${gene.symbol} (${gene.chrom}:${gene.start.toLocaleString()}–${gene.end.toLocaleString()}). Review gnomAD constraint, regional brain expression, BrainSpan vulnerability window, and mosaicism alert above.`
        : `Inspecting gene-level brain expression, developmental trajectory, and constraint for ${gene.symbol}. Choose a benchmark variant above or click any row in the SQL Catalog below.`;
      clearAndAppend(dom.activeVariantCard, title, el('p', { className: 'section-desc' }, desc));
    }
  }
}

function renderCatalogSection() {
  const { sqlRes, rows } = getFilteredCatalogVariants();

  if (dom.catalogCountBadge) {
    dom.catalogCountBadge.textContent = `${rows.length} / ${NEURO_VUS_DATA.variants.length} Variants`;
  }

  if (dom.sqlStatusBanner) {
    if (!sqlRes.ok) {
      dom.sqlStatusBanner.className = 'resolution-banner is-warn';
      dom.sqlStatusBanner.textContent = `SQL Syntax Error: ${sqlRes.error}`;
    } else {
      dom.sqlStatusBanner.className = 'resolution-banner';
      dom.sqlStatusBanner.textContent = `Executed local SQL filter (${sqlRes.normalizedSql}) -> matched ${rows.length} of ${NEURO_VUS_DATA.variants.length} curated variants.`;
    }
  }

  if (dom.variantsTableBody) {
    if (rows.length === 0) {
      const tr = el('tr');
      tr.appendChild(
        el('td', { colspan: '8', style: 'text-align: center; padding: 1.4rem; color: var(--text-muted);' }, 'No variants matched your current SQL + domain/classification filter.')
      );
      clearAndAppend(dom.variantsTableBody, tr);
    } else {
      const trs = rows.map((v) => {
        const gene = genesBySymbol.get(v.gene);
        const domainName = domainsById.get(v.domainId)?.shortLabel ?? v.domainId;
        const tr = el('tr', {
          className: v.id === state.activeVariantId ? 'is-active' : '',
          tabindex: '0',
          'aria-label': `Select ${v.gene} ${v.hgvsP}`,
        });

        const sigLower = v.clinicalSignificance.toLowerCase();
        const sigPill = sigLower.includes('benign')
          ? 'pill-emerald'
          : sigLower.includes('vus') || sigLower.includes('uncertain')
            ? 'pill-amber'
            : 'pill-rose';

        tr.appendChild(el('td', { style: 'font-weight: 700;' }, v.gene));
        const tdHgvs = el('td');
        tdHgvs.appendChild(el('div', { style: 'font-family: var(--font-mono); font-weight: 700;' }, v.hgvsP));
        tdHgvs.appendChild(el('div', { className: 'chip-row-label' }, v.hgvsC));
        tr.appendChild(tdHgvs);

        const tdCoord = el('td');
        tdCoord.appendChild(el('div', { style: 'font-family: var(--font-mono); font-size: 0.78rem;' }, v.grch38Coord));
        tdCoord.appendChild(el('div', { className: 'chip-row-label' }, v.rsid || `ClinVar ${v.clinvarVariationId}`));
        tr.appendChild(tdCoord);

        tr.appendChild(el('td', {}, domainName));

        const tdSig = el('td');
        tdSig.appendChild(el('span', { className: `pill ${sigPill}` }, v.clinicalSignificance));
        tdSig.appendChild(el('div', { className: 'chip-row-label', style: 'margin-top: 0.25rem;' }, `${'★'.repeat(v.reviewStars)}${'☆'.repeat(4 - v.reviewStars)}`));
        tr.appendChild(tdSig);

        const tdMos = el('td');
        tdMos.appendChild(
          el(
            'span',
            { className: `pill ${v.isMosaic ? 'pill-rose' : 'pill-cyan'}` },
            v.isMosaic ? 'Brain Mosaic' : 'Germline'
          )
        );
        tdMos.appendChild(el('div', { className: 'chip-row-label', style: 'margin-top: 0.25rem;' }, v.vafRange));
        tr.appendChild(tdMos);

        tr.appendChild(
          el(
            'td',
            { style: 'font-family: var(--font-mono); font-size: 0.78rem;' },
            `${gene.constraint.pli.toFixed(2)} / ${gene.constraint.loeuf.toFixed(2)}`
          )
        );
        tr.appendChild(el('td', { style: 'font-size: 0.78rem;' }, v.qtlSignal));

        const selectRow = () => {
          state.activeGeneSymbol = v.gene;
          state.activeVariantId = v.id;
          state.parsedCoord = null;
          state.resolutionWarn = false;
          state.resolutionMessage = `Selected ${v.gene} ${v.hgvsP} (${v.grch38Coord}) from SQL triage catalog.`;
          focusTopRegionForGene(gene);
          renderAll();
        };
        tr.addEventListener('click', selectRow);
        tr.addEventListener('keydown', (evt) => {
          if (evt.key === 'Enter' || evt.key === ' ') {
            evt.preventDefault();
            selectRow();
          }
        });
        return tr;
      });
      clearAndAppend(dom.variantsTableBody, ...trs);
    }
  }

  if (dom.triageReportPreview) {
    dom.triageReportPreview.textContent = generateMarkdownTriageReport(
      getActiveGene(),
      getActiveVariant(),
      NEURO_VUS_DATA,
      state.parsedCoord
    );
  }
}

function renderReferences() {
  if (!dom.referencesGrid) return;
  const cards = NEURO_VUS_DATA.references.map((ref) => {
    const card = el('article', { className: 'ref-card' });
    card.appendChild(el('div', { className: 'pill pill-cyan', style: 'margin-bottom: 0.45rem;' }, `PMID: ${ref.pmid}`));
    card.appendChild(el('h3', { style: 'margin: 0 0 0.35rem; font-size: 0.92rem;' }, ref.resource));
    card.appendChild(el('p', { className: 'section-desc', style: 'margin-bottom: 0.5rem; font-size: 0.81rem;' }, ref.citation));
    card.appendChild(
      el('a', { href: ref.url, target: '_blank', rel: 'noopener noreferrer', style: 'font-family: var(--font-mono); font-size: 0.78rem;' }, `PubMed ${ref.pmid} ↗`)
    );
    return card;
  });
  clearAndAppend(dom.referencesGrid, ...cards);
}

function renderAll() {
  renderDomainPresets();
  renderSelectors();
  renderResolutionAndSummary();
  renderAnatomySection();
  renderTrajectorySection();
  renderTriageSection();
  renderCatalogSection();
}

// ---------------------------------------------------------------------------
// File Download & Event Wiring
// ---------------------------------------------------------------------------

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function initDomainCatalogDropdown() {
  if (!dom.catalogDomainFilter) return;
  const opts = [
    el('option', { value: 'all' }, 'All 5 Clinical Domains'),
    ...NEURO_VUS_DATA.domains.map((d) => el('option', { value: d.id }, d.name)),
  ];
  clearAndAppend(dom.catalogDomainFilter, ...opts);
}

function bindEvents() {
  if (dom.themeToggle) {
    dom.themeToggle.addEventListener('click', toggleTheme);
  }

  if (dom.omniboxForm) {
    dom.omniboxForm.addEventListener('submit', (evt) => {
      evt.preventDefault();
      const res = resolveOmniboxQuery(dom.omniboxInput?.value ?? '', NEURO_VUS_DATA);
      state.resolutionWarn = !res.ok;
      state.resolutionMessage = res.message;
      if (res.ok && res.gene) {
        state.activeDomainId = 'all';
        state.activeGeneSymbol = res.gene.symbol;
        state.activeVariantId = res.variant ? res.variant.id : null;
        state.parsedCoord = res.parsedCoord;
        focusTopRegionForGene(res.gene);
      }
      renderAll();
    });
  }

  if (dom.omniboxClear) {
    dom.omniboxClear.addEventListener('click', () => {
      if (dom.omniboxInput) dom.omniboxInput.value = '';
      state.activeDomainId = 'all';
      state.activeGeneSymbol = 'MTOR';
      state.activeVariantId = 'var-mtor-s2215f';
      state.parsedCoord = null;
      state.resolutionWarn = false;
      state.resolutionMessage = 'Reset to flagship benchmark: MTOR p.Ser2215Phe (chr1:11124516:G>A).';
      focusTopRegionForGene(getActiveGene());
      renderAll();
    });
  }

  if (dom.omniboxExamples) {
    dom.omniboxExamples.addEventListener('click', (evt) => {
      const btn = evt.target.closest('button[data-probe]');
      if (!btn) return;
      const probe = btn.getAttribute('data-probe') || '';
      if (dom.omniboxInput) dom.omniboxInput.value = probe;
      const res = resolveOmniboxQuery(probe, NEURO_VUS_DATA);
      state.resolutionWarn = !res.ok;
      state.resolutionMessage = res.message;
      if (res.ok && res.gene) {
        state.activeDomainId = 'all';
        state.activeGeneSymbol = res.gene.symbol;
        state.activeVariantId = res.variant ? res.variant.id : null;
        state.parsedCoord = res.parsedCoord;
        focusTopRegionForGene(res.gene);
      }
      renderAll();
    });
  }

  if (dom.geneSelect) {
    dom.geneSelect.addEventListener('change', (evt) => {
      const sym = evt.target.value;
      const gene = genesBySymbol.get(sym);
      if (!gene) return;
      state.activeGeneSymbol = sym;
      const firstVar = NEURO_VUS_DATA.variants.find((v) => v.gene === sym);
      state.activeVariantId = firstVar ? firstVar.id : null;
      state.parsedCoord = null;
      state.resolutionWarn = false;
      state.resolutionMessage = `Switched to gene ${sym} (${gene.chrom}:${gene.start.toLocaleString()}–${gene.end.toLocaleString()}).`;
      focusTopRegionForGene(gene);
      renderAll();
    });
  }

  if (dom.variantSelect) {
    dom.variantSelect.addEventListener('change', (evt) => {
      const vid = evt.target.value;
      state.activeVariantId = vid || null;
      state.parsedCoord = null;
      const variant = getActiveVariant();
      state.resolutionWarn = false;
      state.resolutionMessage = variant
        ? `Selected ${variant.gene} ${variant.hgvsP} (${variant.grch38Coord}).`
        : `Viewing gene-level expression & constraint for ${state.activeGeneSymbol}.`;
      renderAll();
    });
  }

  for (const btn of [dom.metricGtexRna, dom.metricHpaProtein, dom.metricQtlNes]) {
    if (!btn) continue;
    btn.addEventListener('click', () => {
      state.brainMetric = btn.getAttribute('data-metric') || 'rna';
      renderAnatomySection();
    });
  }

  if (dom.sqlFilterForm) {
    dom.sqlFilterForm.addEventListener('submit', (evt) => {
      evt.preventDefault();
      state.sqlText = dom.sqlFilterInput?.value ?? '';
      renderCatalogSection();
    });
  }

  if (dom.sqlResetBtn) {
    dom.sqlResetBtn.addEventListener('click', () => {
      state.sqlText = '';
      state.domainFilter = 'all';
      state.sigFilter = 'all';
      if (dom.sqlFilterInput) dom.sqlFilterInput.value = '';
      if (dom.catalogDomainFilter) dom.catalogDomainFilter.value = 'all';
      if (dom.catalogSigFilter) dom.catalogSigFilter.value = 'all';
      renderCatalogSection();
    });
  }

  if (dom.sqlPresets) {
    dom.sqlPresets.addEventListener('click', (evt) => {
      const btn = evt.target.closest('button[data-sql]');
      if (!btn) return;
      const sql = btn.getAttribute('data-sql') || '';
      state.sqlText = sql;
      if (dom.sqlFilterInput) dom.sqlFilterInput.value = sql;
      renderCatalogSection();
    });
  }

  if (dom.catalogDomainFilter) {
    dom.catalogDomainFilter.addEventListener('change', (evt) => {
      state.domainFilter = evt.target.value;
      renderCatalogSection();
    });
  }

  if (dom.catalogSigFilter) {
    dom.catalogSigFilter.addEventListener('change', (evt) => {
      state.sigFilter = evt.target.value;
      renderCatalogSection();
    });
  }

  if (dom.exportTsvBtn) {
    dom.exportTsvBtn.addEventListener('click', () => {
      const { rows } = getFilteredCatalogVariants();
      const tsv = variantsToTsv(rows, NEURO_VUS_DATA);
      downloadTextFile('neuro_variants_filtered.tsv', tsv, 'text/tab-separated-values;charset=utf-8');
    });
  }

  if (dom.exportJsonBtn) {
    dom.exportJsonBtn.addEventListener('click', () => {
      const bundle = {
        metadata: NEURO_VUS_DATA.metadata,
        activeGene: getActiveGene(),
        activeVariant: getActiveVariant(),
        parsedCoordinate: state.parsedCoord,
      };
      downloadTextFile(
        `neurovus_${state.activeGeneSymbol.toLowerCase()}_triage.json`,
        `${JSON.stringify(bundle, null, 2)}\n`,
        'application/json;charset=utf-8'
      );
    });
  }

  if (dom.exportMdBtn) {
    dom.exportMdBtn.addEventListener('click', () => {
      const md = generateMarkdownTriageReport(
        getActiveGene(),
        getActiveVariant(),
        NEURO_VUS_DATA,
        state.parsedCoord
      );
      downloadTextFile(
        `neurovus_${state.activeGeneSymbol.toLowerCase()}_triage.md`,
        md,
        'text/markdown;charset=utf-8'
      );
    });
  }

  if (dom.copyMdBtn) {
    dom.copyMdBtn.addEventListener('click', () => {
      const md = generateMarkdownTriageReport(
        getActiveGene(),
        getActiveVariant(),
        NEURO_VUS_DATA,
        state.parsedCoord
      );
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(md).then(() => {
          dom.copyMdBtn.textContent = 'Copied Report!';
          setTimeout(() => {
            dom.copyMdBtn.textContent = 'Copy Markdown Report';
          }, 1600);
        });
      }
    });
  }

  if (dom.printReportBtn) {
    dom.printReportBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Global keyboard shortcuts ('/' focuses omnibox, 'Escape' closes dropdowns)
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (event.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
      event.preventDefault();
      dom.omniboxInput?.focus();
    } else if (event.key === 'Escape') {
      if (dom.suiteAppsDropdown?.open) {
        dom.suiteAppsDropdown.open = false;
      }
      if (document.activeElement === dom.omniboxInput) {
        dom.omniboxInput.blur();
      }
    }
  });
}

function init() {
  syncThemeUi();
  if (dom.syncStatusBadge) {
    dom.syncStatusBadge.textContent = `Monthly ClinVar Sync · ${NEURO_VUS_DATA.metadata.lastSyncedDisplay}`;
  }
  initDomainCatalogDropdown();
  renderReferences();
  bindEvents();
  renderAll();
  registerServiceWorker();
}

init();

function attachSwUpdateToast(reg) {
  if (!reg) return;
  const showBanner = (worker) => {
    if (document.querySelector('[data-sw-update-toast]')) return;
    const bar = document.createElement('div');
    bar.setAttribute('data-sw-update-toast', '1');
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-live', 'polite');
    bar.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;display:flex;align-items:center;gap:0.6rem;padding:0.65rem 0.9rem;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #38bdf8;box-shadow:0 8px 24px rgba(0,0,0,0.4);font-size:0.84rem;';
    const msg = document.createElement('span');
    msg.textContent = 'New offline update ready.';
    const reloadBtn = document.createElement('button');
    reloadBtn.type = 'button';
    reloadBtn.textContent = 'Reload';
    reloadBtn.style.cssText = 'padding:0.3rem 0.65rem;border-radius:6px;border:0;background:#38bdf8;color:#061320;font-weight:700;cursor:pointer;';
    reloadBtn.addEventListener('click', () => {
      if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = 'Later';
    dismissBtn.style.cssText = 'padding:0.3rem 0.5rem;border-radius:6px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;';
    dismissBtn.addEventListener('click', () => bar.remove());
    bar.append(msg, reloadBtn, dismissBtn);
    document.body.appendChild(bar);
  };
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const nw = reg.installing;
    if (!nw) return;
    nw.addEventListener('statechange', () => {
      if (nw.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(nw);
      }
    });
  });
}
