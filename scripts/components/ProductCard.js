/**
 * VOID — ProductCard Component v2
 * Full card anatomy:
 *   - Product image / icon
 *   - Platform tags (Windows / Android)
 *   - Status indicator (Operational / Undetectable)
 *   - Product name + description
 *   - Dual pricing (Free & Paid)
 *   - Best Seller / Recommended badge
 *   - CTA button
 */

const ProductCard = (() => {

  /* ── Platform tag icons ─────────────────────────────── */
  const PLATFORM_ICONS = {
    win:     { label: 'Windows',  icon: 'computer' },
    android: { label: 'Android',  icon: 'smartphone' },
    sdk:     { label: 'SDK',      icon: 'code' },
  };

  /* ── Status presets ─────────────────────────────────── */
  const STATUS = {
    operational:  { label: 'Operacional',    color: '#2dd4a0' },
    undetectable: { label: 'Indetectável',   color: '#00e5ff' },
    maintenance:  { label: 'Manutenção',     color: '#f59e54' },
    offline:      { label: 'Offline',        color: '#f87171' },
  };

  /* ── Seal presets ───────────────────────────────────── */
  const SEALS = {
    bestseller:  { label: '🔥 Best Seller',  cls: 'card-seal--fire' },
    recommended: { label: '⭐ Recomendado',  cls: 'card-seal--star' },
    new:         { label: '✨ Novo',          cls: 'card-seal--new'  },
    sale:        { label: '🏷️ Oferta',       cls: 'card-seal--sale' },
  };

  function render(data) {
    const {
      imageUrl     = '',
      imageAlt     = 'Product image',
      name         = 'Product',
      description  = '',
      platforms    = [],          // e.g. ['win', 'android']
      status       = 'operational',
      freeLabel    = null,        // e.g. 'Grátis (Via Link)' — null = hidden
      paidPrice    = '',          // e.g. '$9.99 / mês'
      paidLabel    = null,        // override text under paid price
      ctaLabel     = 'Detalhes',
      ctaIcon      = 'arrow_forward',
      href         = '#',
      seal         = null,        // 'bestseller' | 'recommended' | 'new' | 'sale'
      id           = '',
    } = data;

    /* platform pills */
    const platformHtml = platforms.map(p => {
      const meta = PLATFORM_ICONS[p] || { label: p, icon: 'devices' };
      return `<span class="cp-platform" title="${meta.label}">
        <span class="material-symbols-outlined" aria-hidden="true">${meta.icon}</span>
        ${meta.label}
      </span>`;
    }).join('');

    /* status dot */
    const st = STATUS[status] || STATUS.operational;
    const statusHtml = `
      <span class="cp-status" style="--st-color:${st.color};">
        <span class="cp-status__dot" aria-hidden="true"></span>
        ${st.label}
      </span>`;

    /* seal */
    const sealMeta = seal ? SEALS[seal] : null;
    const sealHtml = sealMeta
      ? `<div class="cp-seal ${sealMeta.cls}" aria-label="${sealMeta.label}">${sealMeta.label}</div>`
      : '';

    /* pricing */
    const freeHtml = freeLabel
      ? `<div class="cp-price cp-price--free">
           <span class="cp-price__tag">Grátis</span>
           <span class="cp-price__sub">${freeLabel}</span>
         </div>`
      : '';

    const paidHtml = paidPrice
      ? `<div class="cp-price cp-price--paid">
           <span class="cp-price__tag">${paidPrice}</span>
           <span class="cp-price__sub">${paidLabel || 'Plano Pro'}</span>
         </div>`
      : '';

    const priceBlock = (freeHtml || paidHtml)
      ? `<div class="cp-pricing">${freeHtml}${paidHtml}</div>`
      : '';

    return `
      <article class="card-product-v2${sealMeta ? ' card-product-v2--featured' : ''}" role="listitem" data-id="${id}">

        <!-- Seal -->
        ${sealHtml}

        <!-- Image -->
        <div class="cp-image">
          <img src="${imageUrl}" alt="${imageAlt}" loading="lazy">
          <div class="cp-image__shimmer" aria-hidden="true"></div>
        </div>

        <!-- Platform + Status row -->
        <div class="cp-meta-row">
          <div class="cp-platforms">${platformHtml || '<span class="cp-platform"><span class="material-symbols-outlined" aria-hidden="true">devices</span>Multi</span>'}</div>
          ${statusHtml}
        </div>

        <!-- Body -->
        <div class="cp-body">
          <h3 class="cp-name">${name}</h3>
          ${description ? `<p class="cp-desc">${description}</p>` : ''}
        </div>

        <!-- Pricing -->
        ${priceBlock}

        <!-- CTA -->
        <a href="${href}" class="btn btn-primary cp-cta" ${sealMeta ? 'style="box-shadow:0 0 20px rgba(0,229,255,0.35);"' : ''}>
          <span class="material-symbols-outlined" style="font-size:1.05rem;" aria-hidden="true">${ctaIcon}</span>
          ${ctaLabel}
        </a>

      </article>
    `;
  }

  function renderAll(selector, items = []) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.setAttribute('role', 'list');
    container.innerHTML = items.map(render).join('');
  }

  return { render, renderAll };
})();
