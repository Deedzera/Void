/**
 * VOID — DashboardChart Component
 * Renders a premium SVG-based activity chart (Line or Bar).
 *
 * Usage:
 *   DashboardChart.init('#activity-chart', {
 *     title: 'Atividade Semanal',
 *     data: [45, 52, 38, 65, 48, 72, 58],
 *     labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
 *     color: 'var(--color-primary)'
 *   });
 */

const DashboardChart = (() => {

  function _render(props) {
    const {
      title = 'Gráfico',
      data = [],
      labels = [],
      color = 'var(--color-primary)'
    } = props;

    const maxVal = Math.max(...data, 10);
    const chartHeight = 160;
    const chartWidth = 400;
    const padding = 20;

    // Generate points for SVG path
    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * (chartWidth - padding * 2) + padding;
      const y = chartHeight - (val / maxVal) * (chartHeight - padding * 2) - padding;
      return { x, y };
    });

    const pathD = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
    const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map(pct => {
      const y = chartHeight - pct * (chartHeight - padding * 2) - padding;
      return `<line x1="${padding}" y1="${y}" x2="${chartWidth - padding}" y2="${y}" stroke="rgba(255,255,255,0.05)" stroke-width="1" />`;
    }).join('');

    return `
      <div class="card card--dashboard-chart">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-sm font-bold uppercase tracking-wider text-dim">${title}</h3>
          <div class="flex gap-2">
            <span class="badge badge-primary">Tempo Real</span>
          </div>
        </div>

        <div class="chart-container" style="position:relative; height:${chartHeight}px; width:100%;">
          <svg viewBox="0 0 ${chartWidth} ${chartHeight}" preserveAspectRatio="none" style="width:100%; height:100%; display:block;">
            <defs>
              <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${color}" stop-opacity="0.2" />
                <stop offset="100%" stop-color="${color}" stop-opacity="0" />
              </linearGradient>
            </defs>
            
            ${gridLines}

            <!-- Area -->
            <path d="${areaD}" fill="url(#chart-gradient)" />
            
            <!-- Line -->
            <path d="${pathD}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
                  style="filter: drop-shadow(0 0 8px ${color});" />
            
            <!-- Points -->
            ${points.map(p => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="var(--color-surface)" stroke="${color}" stroke-width="2" />`).join('')}
          </svg>
        </div>

        <div class="flex justify-between mt-4" style="margin-left: ${padding}px; margin-right: ${padding}px;">
          ${labels.map(l => `<span class="text-xs text-dim font-bold" style="width: 1ch; text-align: center; display: flex; justify-content: center; flex: 1;">${l}</span>`).join('')}
        </div>
      </div>
    `;
  }

  function init(selector, props = {}) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.innerHTML = _render(props);
  }

  return { init };
})();
