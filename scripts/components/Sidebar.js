/**
 * VOID — Sidebar Component
 * Renders the left-hand navigation sidebar used in dashboard and admin pages.
 *
 * Usage:
 *   Sidebar.init('#void-sidebar', {
 *     brand: { name: 'VOID', sub: 'Portal v2.0' },
 *     navItems: [
 *       { label: 'Dashboard', icon: 'dashboard', href: '#', active: true },
 *       { label: 'My Licenses', icon: 'vpn_key', href: '#' },
 *     ],
 *     storageUsed: 65,   // 0–100 percent
 *     storageLabel: '6.5 GB of 10 GB used',
 *     upgradeCta: 'UPGRADE PRO',
 *     upgradeHref: '#'
 *   });
 */

const Sidebar = (() => {

  function _render(props) {
    const {
      brand        = { name: 'VOID', sub: 'Portal v2.0' },
      navItems     = [],
      storageUsed  = null,     // number 0-100, pass null to hide
      storageLabel = '',
      upgradeCta   = null,
      upgradeHref  = '#',
    } = props;

    const navLinks = navItems.map(({ label, icon, href, active }) => `
      <a class="sidebar__link${active ? ' active' : ''}" href="${href}" aria-current="${active ? 'page' : 'false'}">
        <span class="material-symbols-outlined" aria-hidden="true">${icon}</span>
        <span>${label}</span>
      </a>
    `).join('');

    const storageEl = storageUsed !== null ? `
      <div style="background: rgba(32,71,75,0.4); border-radius: var(--radius-lg); padding: var(--space-4); margin-bottom: var(--space-3);">
        <p class="text-xs text-muted" style="margin-bottom: var(--space-2);">Storage Usage</p>
        <div class="progress-bar" style="margin-bottom: var(--space-2);">
          <div class="progress-bar__fill" style="width: ${Math.min(100, storageUsed)}%;"></div>
        </div>
        <p style="font-size: 0.6rem; color: var(--color-text-muted);">${storageLabel}</p>
      </div>` : '';

    const upgradeEl = upgradeCta ? `
      <a href="${upgradeHref}" class="btn btn-primary btn-full">
        <span class="material-symbols-outlined" style="font-size:1rem;">bolt</span>
        ${upgradeCta}
      </a>` : '';

    return `
      <div class="sidebar__brand">
        <div class="sidebar__brand-icon">
          <span class="material-symbols-outlined" aria-hidden="true">blur_on</span>
        </div>
        <div>
          <div class="sidebar__brand-name">${brand.name}</div>
          <div class="sidebar__brand-sub">${brand.sub}</div>
        </div>
      </div>

      <nav class="sidebar__nav" aria-label="Sidebar navigation">
        ${navLinks}
      </nav>

      <div class="sidebar__footer">
        ${storageEl}
        ${upgradeEl}
      </div>
    `;
  }

  function init(selector, props = {}) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.className = 'sidebar';
    el.setAttribute('role', 'navigation');
    el.innerHTML = _render(props);
  }

  return { init };
})();
