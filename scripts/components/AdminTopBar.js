/**
 * VOID — AdminTopBar Component
 * Renders the admin page top bar with:
 *   - Desktop: search input (left), system status (right)
 *   - Mobile:  brand logo (left), status pill (center), hamburger menu (right)
 *
 * Also handles the slide-down mobile nav drawer and its toggle logic.
 *
 * Usage:
 *   AdminTopBar.init('#void-admin-topbar', {
 *     searchPlaceholder: 'Pesquisar utilizadores…',
 *     activeLink: 'Utilizadores',
 *     drawerLinks: [
 *       { label: 'Utilizadores', icon: 'group',    href: '#', active: true },
 *       { label: 'Chaves',       icon: 'key',       href: '#' },
 *       { label: 'Relatórios',   icon: 'analytics', href: '#' },
 *       { label: 'Definições',   icon: 'settings',  href: '#' },
 *     ],
 *   });
 */

const AdminTopBar = (() => {

  function _render(props) {
    const {
      searchPlaceholder = 'Pesquisar…',
      drawerLinks       = [],
    } = props;

    const drawerItems = drawerLinks.map(({ label, icon, href, active }) => `
      <a class="admin-mobile-drawer__link${active ? ' active' : ''}" href="${href}">
        <span class="material-symbols-outlined">${icon}</span>
        ${label}
      </a>
    `).join('');

    return `
      <!-- ── Top Bar ─────────────────────────────────────── -->
      <header class="top-bar--admin" id="admin-top-bar-inner">

        <!-- Desktop: search (left) -->
        <div class="input-group desktop-only" style="max-width:28rem; width:100%;">
          <span class="material-symbols-outlined" aria-hidden="true">search</span>
          <input class="input" type="text"
            placeholder="${searchPlaceholder}"
            aria-label="${searchPlaceholder}">
        </div>

        <!-- Mobile: brand logo (left) -->
        <a class="admin-mobile-brand mobile-only" href="#">
          <span class="material-symbols-outlined admin-mobile-brand__icon">terminal</span>
          <span class="admin-mobile-brand__text">Void</span>
        </a>

        <!-- Mobile: status pill (center) -->
        <div class="admin-mobile-status mobile-only"
             style="position:absolute; left:50%; transform:translateX(-50%);">
          <span class="admin-mobile-status__dot"></span>
          <span class="admin-mobile-status__label">Online</span>
        </div>

        <!-- Desktop: system status (right) -->
        <div class="flex items-center gap-4 desktop-only">
          <div class="flex items-center gap-3">
            <div style="text-align:right;">
              <p class="text-xs text-primary uppercase tracking-wider font-bold">Estado</p>
              <p style="font-size:var(--text-sm); font-weight:700; color:var(--color-success);">
                Sistema Online
              </p>
            </div>
            <div style="width:2rem; height:2rem; border-radius:var(--radius-sm);
                        background:var(--color-primary-dim);
                        border:1px solid rgba(0,229,255,0.20);
                        display:flex; align-items:center; justify-content:center;">
              <span class="material-symbols-outlined text-primary" aria-hidden="true">
                verified_user
              </span>
            </div>
          </div>
        </div>

        <!-- Mobile: hamburger button (right) -->
        <button class="admin-mobile-menu-btn mobile-only"
                id="admin-mob-menu-btn"
                aria-label="Abrir menu"
                aria-expanded="false">
          <span class="material-symbols-outlined">menu</span>
        </button>

      </header>

      <!-- ── Mobile slide-down drawer ────────────────────── -->
      <nav class="admin-mobile-drawer mobile-only"
           id="admin-mob-drawer"
           aria-label="Menu admin mobile">

        ${drawerItems}

        <!-- System status row -->
        <div class="admin-mobile-drawer__status">
          <span class="material-symbols-outlined"
                style="color:var(--color-success); font-size:1.1rem;">verified_user</span>
          <div>
            <p style="font-size:0.6rem; font-weight:700; text-transform:uppercase;
                      letter-spacing:0.1em; color:var(--color-primary);">
              Estado do Sistema
            </p>
            <p style="font-size:0.8rem; font-weight:700; color:var(--color-success);">
              Sistema Online
            </p>
          </div>
        </div>

      </nav>
    `;
  }

  /**
   * Wire the hamburger toggle.
   * @param {HTMLElement} container  The component root element
   */
  function _initToggle(container) {
    const btn    = container.querySelector('#admin-mob-menu-btn');
    const drawer = container.querySelector('#admin-mob-drawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.querySelector('.material-symbols-outlined').textContent =
        isOpen ? 'close' : 'menu';
    });
  }

  /**
   * Mount the AdminTopBar into a DOM element.
   * @param {string} selector  CSS selector for the wrapper element
   * @param {Object} props     Component configuration
   */
  function init(selector, props = {}) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.innerHTML = _render(props);
    _initToggle(el);
  }

  return { init };
})();
