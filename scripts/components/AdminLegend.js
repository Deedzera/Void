/**
 * VOID — AdminLegend Component
 * Renders the icon-legend shown below admin data tables,
 * explaining each action button.
 *
 * Usage:
 *   AdminLegend.init('#admin-legend', [
 *     { icon: 'key',        label: 'Ver Chaves de Utilizador', color: 'primary' },
 *     { icon: 'lock_reset', label: 'Repor Password',           color: 'primary' },
 *     { icon: 'block',      label: 'Banir Utilizador',         color: 'danger'  },
 *   ]);
 *
 * Props per item:
 *   icon  {string}  — Material Symbol icon name
 *   label {string}  — Description text
 *   color {string}  — CSS variable key: 'primary' | 'danger' | 'success' | 'muted'
 */

const AdminLegend = (() => {

  function _renderItem({ icon, label, color = 'primary' }) {
    return `
      <div class="admin-legend-item">
        <span class="material-symbols-outlined text-${color}">${icon}</span>
        <span>${label}</span>
      </div>
    `;
  }

  /**
   * Mount the legend into a DOM element.
   * @param {string} selector  CSS selector for the container
   * @param {Array}  items     Array of legend item config objects
   */
  function init(selector, items = []) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.className = 'admin-legend-unit';
    el.innerHTML = items.map(_renderItem).join('');
  }

  return { init };
})();
