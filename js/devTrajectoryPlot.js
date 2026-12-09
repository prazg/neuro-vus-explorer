/**
 * BrainSpan Prenatal-to-Adult Developmental Expression Trajectory Chart (SVG)
 * Plots 9 developmental stages across 4 anatomical compartments:
 *   Neocortex, Cerebellum, Striatum / Subcortical, White Matter / Spinal
 * with a vertical dashed Birth landmark between 24–37 PCW and 0–1 yr.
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

export const TRAJECTORY_SERIES_META = [
  {
    key: 'neocortex',
    label: 'Neocortex',
    cssVar: '--accent-cyan',
    fallback: '#38bdf8',
    dash: null,
  },
  {
    key: 'cerebellum',
    label: 'Cerebellum',
    cssVar: '--accent-emerald',
    fallback: '#10b981',
    dash: '7,4',
  },
  {
    key: 'striatum',
    label: 'Striatum / Subcortical',
    cssVar: '--accent-amber',
    fallback: '#f59e0b',
    dash: '3,4',
  },
  {
    key: 'whiteMatterSpinal',
    label: 'White Matter / Spinal',
    cssVar: '--accent-rose',
    fallback: '#f472b6',
    dash: '9,3,2,3',
  },
];

export function renderDevTrajectoryPlot(
  container,
  { stages, gene, activeStageIndex = 3, onSelectStage }
) {
  if (!container) return;
  container.replaceChildren();

  const seriesObj = gene?.brainSpanTrajectory?.series ?? {};
  const allVals = TRAJECTORY_SERIES_META.flatMap((m) => seriesObj[m.key] ?? []);
  const maxVal = Math.max(8, Math.ceil((Math.max(0, ...allVals) + 0.6) / 2) * 2);

  const width = 840;
  const height = 350;
  const margin = { top: 44, right: 32, bottom: 64, left: 58 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  const xFor = (idx) =>
    margin.left + (stages.length > 1 ? (idx / (stages.length - 1)) * plotW : plotW / 2);
  const yFor = (val) => margin.top + plotH - (val / maxVal) * plotH;

  const light = isLightTheme();
  const bgSurface = light ? '#ffffff' : '#091221';
  const prenatalTint = light ? 'rgba(3, 105, 161, 0.05)' : 'rgba(56, 189, 248, 0.05)';
  const gridColor = getCssColor('--border-subtle', '#1b2d48');
  const textMuted = getCssColor('--text-muted', '#94a3b8');
  const textPrimary = getCssColor('--text-primary', '#f1f5f9');
  const birthColor = getCssColor('--accent-amber', '#f59e0b');

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'trajectory-svg',
    role: 'img',
    'aria-label': `BrainSpan prenatal-to-adult RNA trajectory for ${gene?.symbol ?? ''} across 9 stages`,
  });

  // Card Background
  svg.appendChild(
    svgEl('rect', {
      x: 1,
      y: 1,
      width: width - 2,
      height: height - 2,
      rx: 12,
      fill: bgSurface,
      stroke: gridColor,
      'stroke-width': 1.2,
    })
  );

  // Birth X coordinate midpoint between stage 2 (24–37 PCW) and stage 3 (0–1 yr)
  const birthX = (xFor(2) + xFor(3)) / 2;

  // Prenatal shaded backdrop
  svg.appendChild(
    svgEl('rect', {
      x: margin.left,
      y: margin.top,
      width: birthX - margin.left,
      height: plotH,
      fill: prenatalTint,
    })
  );

  svg.appendChild(
    svgEl(
      'text',
      {
        x: margin.left + 10,
        y: margin.top + 16,
        class: 'traj-zone-label',
        fill: getCssColor('--accent-cyan', '#38bdf8'),
      },
      'PRENATAL (PCW)'
    )
  );

  svg.appendChild(
    svgEl(
      'text',
      {
        x: birthX + 12,
        y: margin.top + 16,
        class: 'traj-zone-label',
        fill: textMuted,
      },
      'POSTNATAL -> ADULTHOOD'
    )
  );

  // Horizontal Y-axis gridlines
  const ySteps = 4;
  for (let i = 0; i <= ySteps; i += 1) {
    const val = (maxVal / ySteps) * i;
    const y = yFor(val);
    svg.appendChild(
      svgEl('line', {
        x1: margin.left,
        y1: y,
        x2: width - margin.right,
        y2: y,
        stroke: gridColor,
        'stroke-width': i === 0 ? 1.4 : 0.9,
        'stroke-dasharray': i === 0 ? null : '3,4',
      })
    );
    svg.appendChild(
      svgEl(
        'text',
        {
          x: margin.left - 10,
          y: y + 4,
          'text-anchor': 'end',
          class: 'traj-axis-text',
          fill: textMuted,
        },
        val.toFixed(0)
      )
    );
  }

  // Y-axis label
  svg.appendChild(
    svgEl(
      'text',
      {
        x: 18,
        y: margin.top + plotH / 2,
        transform: `rotate(-90 18 ${margin.top + plotH / 2})`,
        'text-anchor': 'middle',
        class: 'traj-axis-title',
        fill: textMuted,
      },
      'BrainSpan log2(RPKM + 1)'
    )
  );

  // Vertical Birth landmark
  svg.appendChild(
    svgEl('line', {
      x1: birthX,
      y1: margin.top - 4,
      x2: birthX,
      y2: margin.top + plotH,
      stroke: birthColor,
      'stroke-width': 2,
      'stroke-dasharray': '6,4',
    })
  );
  svg.appendChild(
    svgEl('rect', {
      x: birthX - 24,
      y: margin.top - 24,
      width: 48,
      height: 18,
      rx: 9,
      fill: light ? '#fef3c7' : 'rgba(245, 158, 11, 0.18)',
      stroke: birthColor,
      'stroke-width': 1,
    })
  );
  svg.appendChild(
    svgEl(
      'text',
      {
        x: birthX,
        y: margin.top - 11,
        'text-anchor': 'middle',
        class: 'traj-birth-badge',
        fill: birthColor,
      },
      'Birth'
    )
  );

  // Active stage vertical guide
  if (activeStageIndex >= 0 && activeStageIndex < stages.length) {
    const ax = xFor(activeStageIndex);
    svg.appendChild(
      svgEl('line', {
        x1: ax,
        y1: margin.top,
        x2: ax,
        y2: margin.top + plotH,
        stroke: getCssColor('--accent-cyan', '#38bdf8'),
        'stroke-width': 1.5,
        opacity: '0.45',
      })
    );
  }

  // Plot all 4 anatomical trajectories
  for (const meta of TRAJECTORY_SERIES_META) {
    const values = seriesObj[meta.key] ?? [];
    if (values.length !== stages.length) continue;

    const stroke = getCssColor(meta.cssVar, meta.fallback);
    const pts = values.map((v, idx) => `${xFor(idx).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');

    svg.appendChild(
      svgEl('polyline', {
        points: pts,
        fill: 'none',
        stroke,
        'stroke-width': 2.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-dasharray': meta.dash,
      })
    );

    values.forEach((v, idx) => {
      const cx = xFor(idx);
      const cy = yFor(v);
      const isActive = idx === activeStageIndex;
      svg.appendChild(
        svgEl('circle', {
          cx,
          cy,
          r: isActive ? 5.5 : 3.8,
          fill: isActive ? bgSurface : stroke,
          stroke,
          'stroke-width': isActive ? 2.8 : 1.5,
          'pointer-events': 'none',
        })
      );
    });
  }

  // Interactive column hit targets & X-axis stage labels
  stages.forEach((stage, idx) => {
    const x = xFor(idx);
    const isActive = idx === activeStageIndex;

    const btnGroup = svgEl('g', {
      class: `traj-stage-node${isActive ? ' is-active' : ''}`,
      tabindex: '0',
      role: 'button',
      'aria-pressed': isActive ? 'true' : 'false',
      'aria-label': `Inspect BrainSpan stage ${stage.label} (${stage.epoch})`,
    });

    btnGroup.appendChild(
      svgEl('rect', {
        x: x - 34,
        y: margin.top,
        width: 68,
        height: plotH + 42,
        fill: 'transparent',
        cursor: 'pointer',
      })
    );

    btnGroup.appendChild(
      svgEl(
        'text',
        {
          x,
          y: margin.top + plotH + 20,
          'text-anchor': 'middle',
          class: isActive ? 'traj-axis-text is-active' : 'traj-axis-text',
          fill: isActive ? textPrimary : textMuted,
          'font-weight': isActive ? '700' : '500',
        },
        stage.label
      )
    );

    btnGroup.appendChild(
      svgEl(
        'text',
        {
          x,
          y: margin.top + plotH + 34,
          'text-anchor': 'middle',
          class: 'traj-epoch-sub',
          fill: textMuted,
        },
        stage.epoch.split(' ')[0]
      )
    );

    const activate = () => {
      if (typeof onSelectStage === 'function') {
        onSelectStage(idx);
      }
    };
    btnGroup.addEventListener('click', activate);
    btnGroup.addEventListener('keydown', (evt) => {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        activate();
      }
    });

    svg.appendChild(btnGroup);
  });

  container.appendChild(svg);
}
