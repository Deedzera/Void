/**
 * VOID — Header Component
 * Renders the sticky top navigation bar.
 *
 * Usage:
 *   Header.init('#void-header', {
 *     navLinks: [{ label: 'Products', href: '/products' }, ...],
 *     showSearch: true,
 *     showCart: true,
 *     userAvatarUrl: 'https://...',
 *     activePage: 'Products'
 *   });
 */

const Header = (() => {

  /**
   * Build the HTML string for the navbar.
   * @param {Object} props
   * @returns {string}
   */
  function _render(props) {
    const {
      navLinks    = [],
      showSearch  = false,
      showCart    = false,
      userAvatarUrl = null,
      loginHref   = '#',
      logoHref    = '/',
      logoBrand   = 'Void',
      activePage  = '',
    } = props;

    const navItems = navLinks.map(({ label, href }) => {
      const isActive = label === activePage ? ' active' : '';
      return `<a class="nav-link${isActive}" href="${href}">${label}</a>`;
    }).join('');

    const searchEl = showSearch ? `
      <div class="input-group" style="max-width:18rem;">
        <span class="material-symbols-outlined">search</span>
        <input class="input" type="text" placeholder="Pesquisar ecossistema…" aria-label="Pesquisar">
      </div>` : '';

    const cartEl = showCart ? `
      <button class="btn btn-icon" aria-label="Cart" id="header-cart-btn">
        <span class="material-symbols-outlined">shopping_cart</span>
      </button>` : '';

    const userEl = userAvatarUrl
      ? `<div class="avatar avatar--md">
           <img src="${userAvatarUrl}" alt="Avatar do utilizador">
         </div>`
      : `<a href="${loginHref}" class="btn btn-primary btn-sm">Entrar</a>`;

    return `
      <div class="navbar__brand" href="${logoHref}">
        <span class="material-symbols-outlined navbar__logo-icon" aria-hidden="true">terminal</span>
        <h2 class="navbar__logo-text">${logoBrand}</h2>
      </div>

      <nav class="navbar__nav" aria-label="Main navigation">
        ${navItems}
      </nav>

      <div class="navbar__actions">
        ${searchEl}
        ${cartEl}
        ${userEl}
      </div>
    `;
  }

  /**
   * Mount the header into a DOM element.
   * @param {string} selector  CSS selector for the container element
   * @param {Object} props     Component configuration
   */
  function init(selector, props = {}) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.className = 'navbar';
    el.setAttribute('role', 'banner');
    el.innerHTML = _render(props);

    // Mobile hamburger (injected if nav has links)
    _initMobileMenu(el);
  }

  function _initMobileMenu(el) {
    const nav = el.querySelector('.navbar__nav');
    if (!nav || nav.children.length === 0) return;

    // Inject hamburger button
    const btn = document.createElement('button');
    btn.className = 'btn btn-icon mobile-menu-toggle';
    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.style.display = 'none'; // shown via CSS media query
    btn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    el.querySelector('.navbar__actions').append(btn);

    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('mobile-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.innerHTML = isOpen
        ? '<span class="material-symbols-outlined">close</span>'
        : '<span class="material-symbols-outlined">menu</span>';
    });
  }

  return { init };
})();

// ── Mobile nav open style (injected once) ──────────────────
const _headerStyle = document.createElement('style');
_headerStyle.textContent = `
  @media (max-width: 768px) {
    .mobile-menu-toggle { display: flex !important; }
    .navbar__nav {
      display: none;
      position: absolute;
      top: 100%;
      left: 0; right: 0;
      flex-direction: column;
      padding: 1rem 1.5rem;
      background: var(--glass-bg);
      backdrop-filter: var(--glass-blur);
      border-bottom: 1px solid var(--glass-border);
      gap: 0.5rem;
    }
    .navbar__nav.mobile-open { display: flex; }
    .navbar__nav .nav-link   { padding: 0.5rem 0; font-size: 1rem; }
    .navbar { position: relative; }
  }
`;
document.head.appendChild(_headerStyle);
