/**
 * VOID — KpiCard Component
 * Renders a row of KPI statistic cards into a container.
 *
 * Usage:
 *   KpiCard.renderAll('#kpi-strip', [
 *     { label: 'Total de Utilizadores Ativos', value: '12.482' },
 *     { label: 'Chaves Geradas (24h)',          value: '1.104',  accent: 'primary' },
 *     { label: 'Falhas de Autenticação',         value: '12',     accent: 'danger' },
 *   ]);
 *
 * Props per item:
 *   label  {string}  — metric description shown above the value
 *   value  {string}  — the big number / stat to display
 *   accent {string}  — optional CSS variable key: 'primary' | 'danger' | 'success' | (empty = default text color)
 */

const KpiCard = (() => {

  /**
   * Build HTML string for a single KPI card.
   * @param {Object} data
   * @returns {string}
   */
  function render(data) {
    const {
      label  = 'Métrica',
      value  = '—',
      accent = null,
    } = data;

    const valueColor = accent
      ? `color: var(--color-${accent});`
      : '';

    return `
      <div class="card" style="padding: var(--space-4); display: flex; flex-direction: column; justify-content: center; min-height: 100px;">
        <p class="text-xs text-dim uppercase tracking-wider font-bold mb-1" style="line-height:1.2;">${label}</p>
        <p style="font-size: var(--text-3xl); font-weight: 900; line-height: 1; ${valueColor}">${value}</p>
      </div>
    `;
  }

  /**
   * Render multiple KPI cards into a container.
   * @param {string} selector   CSS selector for the grid container
   * @param {Array}  items      Array of card config objects
   */
  function renderAll(selector, items = []) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = items.map(render).join('');
  }

  return { render, renderAll };
})();
