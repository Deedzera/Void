/**
 * VOID — StatCard Component
 * Renders a KPI statistic card.
 *
 * Usage:
 *   StatCard.renderAll('#stats-grid', [
 *     {
 *       label: 'Active Licenses',
 *       value: '12',
 *       icon: 'verified_user',
 *       trend: '+20%',
 *       trendLabel: 'since last month',
 *       trendType: 'up'     // 'up' | 'down' | 'warn' | 'muted'
 *     },
 *   ]);
 */

const StatCard = (() => {

  function render(data) {
    const {
      label      = 'Metric',
      value      = '—',
      icon       = 'bar_chart',
      trend      = null,
      trendLabel = '',
      trendType  = 'muted',
    } = data;

    const trendIcon = {
      up:   'trending_up',
      down: 'trending_down',
      warn: 'priority_high',
      muted:'',
    }[trendType] || '';

    const trendEl = trend ? `
      <div class="card-stat__trend">
        <span class="card-stat__trend--${trendType}">
          ${trendIcon ? `<span class="material-symbols-outlined" style="font-size:0.8rem;" aria-hidden="true">${trendIcon}</span>` : ''}
          ${trend}
        </span>
        <span class="text-dim">${trendLabel}</span>
      </div>` : '';

    return `
      <div class="card card-stat" role="figure" aria-label="${label}: ${value}">
        <div class="card-stat__glow" aria-hidden="true"></div>
        <div class="card-stat__header">
          <div>
            <p class="card-stat__label">${label}</p>
            <p class="card-stat__value">${value}</p>
          </div>
          <div class="card-stat__icon">
            <span class="material-symbols-outlined" aria-hidden="true">${icon}</span>
          </div>
        </div>
        ${trendEl}
      </div>
    `;
  }

  function renderAll(selector, items = []) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = items.map(render).join('');
  }

  return { render, renderAll };
})();
