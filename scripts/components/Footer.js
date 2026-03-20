/**
 * VOID — Footer Component
 * Renders the site footer.
 *
 * Usage:
 *   Footer.init('#void-footer', {
 *     links: [{ label: 'Privacy', href: '/privacy' }, ...],
 *     socialLinks: [{ label: 'Discord', href: '#', icon: 'discord' }, ...],
 *     copyright: '© 2025 Void Ecosystem. All rights reserved.'
 *   });
 */

const Footer = (() => {

  function _render(props) {
    const {
      links       = [],
      socialLinks = [],
      copyright   = `© ${new Date().getFullYear()} Void Ecosystem. Todos os direitos reservados.`,
      brand       = 'Void',
    } = props;

    // Divide links in half for two columns
    const half = Math.ceil(links.length / 2) || 1;
    const col1Links = links.slice(0, half);
    const col2Links = links.slice(half);

    const renderCol = (title, items) => {
      if (!items.length) return '';
      return `
        <div class="flex flex-col gap-3">
          <h4 style="font-size: var(--text-xs); font-weight: 800; color: var(--color-text); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2);">${title}</h4>
          ${items.map(({ label, href }) => `<a class="footer__link" href="${href}">${label}</a>`).join('')}
        </div>
      `;
    };

    const socialItems = socialLinks.map(({ label, href }) =>
      `<a class="footer__link" href="${href}" target="_blank" rel="noopener">${label}</a>`
    ).join('');

    return `
      <!-- Glow background -->
      <div style="position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; height: 300px; background: radial-gradient(ellipse 60% 100% at 50% 100%, rgba(0,229,255,0.03) 0%, transparent 70%); pointer-events: none; z-index: 0;"></div>
      
      <div class="footer__inner container" style="position: relative; z-index: 1;">
        
        <div class="grid gap-12 mb-10" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
          
          <!-- Brand Column -->
          <div class="flex flex-col gap-4" style="max-width: 20rem;">
            <div class="flex items-center gap-3">
              <div style="width: 2.5rem; height: 2.5rem; background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; color: #030c0d; box-shadow: var(--glow-primary-sm);">
                <span class="material-symbols-outlined" aria-hidden="true" style="font-size: 1.2rem;">terminal</span>
              </div>
              <span style="font-size: var(--text-lg); font-weight: 900; text-transform: uppercase; letter-spacing: -0.02em; color: var(--color-text);">${brand}</span>
            </div>
            <p style="font-size: var(--text-sm); line-height: 1.6; color: var(--color-text-muted);">
              Acesso seguro e encriptado a ferramentas digitais premium. Construção pensada para máxima performance e anonimato absoluto.
            </p>
          </div>

          <!-- Links Columns -->
          ${renderCol('Navegação', col1Links)}
          ${renderCol('Legal & Ajuda', col2Links)}
          
          <!-- Newsletter Column -->
          <div class="flex flex-col gap-3">
            <h4 style="font-size: var(--text-xs); font-weight: 800; color: var(--color-text); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2);">Newsletter</h4>
            <p style="font-size: var(--text-xs); color: var(--color-text-muted);">Recebe atualizações de segurança e drop alerts diretamente no teu email.</p>
            <form class="input-group" style="margin-top: var(--space-2); max-width: 100%; height: 2.8rem;" onsubmit="event.preventDefault(); this.innerHTML = '<p style=\\'color:var(--color-primary);font-size:var(--text-xs);font-weight:700;display:flex;align-items:center;height:100%;\\'><span class=\\'material-symbols-outlined\\' style=\\'margin-right:var(--space-2);font-size:1.2rem;\\'>check_circle</span>Subscrito em segurança.</p>';">
              <span class="material-symbols-outlined" style="font-size: 1.2rem; left: 0.9rem;">mail</span>
              <input class="input" type="email" placeholder="Endereço de e-mail" aria-label="Introduza o seu email" required style="padding-left: 2.8rem; padding-right: 3.5rem; height: 100%; border-radius: var(--radius-lg);">
              <button type="submit" class="btn btn-primary" aria-label="Subscrever newsletter" style="position: absolute; right: 0.4rem; padding: 0.35rem; min-width: auto; height: 2rem; border-radius: calc(var(--radius-lg) - 2px); display: flex; align-items: center; justify-content: center;"><span class="material-symbols-outlined" style="font-size: 1.2rem; margin: 0;">arrow_forward</span></button>
            </form>
          </div>
          
        </div>

        <div style="width: 100%; height: 1px; background: rgba(0, 229, 255, 0.08); margin: var(--space-8) 0 var(--space-6);"></div>

        <div class="flex items-center justify-between gap-4" style="flex-wrap: wrap;">
          <p class="footer__copy">${copyright}</p>
          ${socialItems ? `<nav class="flex gap-4" aria-label="Redes Sociais">${socialItems}</nav>` : ''}
        </div>
        
      </div>
    `;
  }

  function init(selector, props = {}) {
    const el = document.querySelector(selector);
    if (!el) return;

    el.className = 'footer';
    el.setAttribute('role', 'contentinfo');
    el.innerHTML = _render(props);
  }

  return { init };
})();
