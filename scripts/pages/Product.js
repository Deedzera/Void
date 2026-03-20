document.addEventListener('DOMContentLoaded', () => {

  /* ── Thumbnail gallery ──────────────────── */
  const thumbs  = document.querySelectorAll('.ph-thumb');
  const heroImg = document.getElementById('hero-img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (heroImg && thumb.dataset.src) {
        heroImg.style.opacity = '0';
        setTimeout(() => {
          heroImg.src = thumb.dataset.src;
          heroImg.style.opacity = '1';
        }, 200);
      }
    });
  });
  if (heroImg) heroImg.style.transition = 'opacity 0.2s ease';

  /* ── Plan selector ──────────────────────── */
  const plans       = document.querySelectorAll('.ph-plan');
  const priceEl     = document.getElementById('selected-price');
  const periodEl    = document.getElementById('selected-period');
  const buyBtn      = document.getElementById('buy-btn');

  function updateBuyBtn(type) {
    if (type === 'free') {
      buyBtn.className = 'ph-buy-btn ph-buy-btn--free';
      buyBtn.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">link</span> Gerar Chave Grátis`;
    } else {
      buyBtn.className = 'ph-buy-btn ph-buy-btn--paid';
      buyBtn.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">bolt</span> Comprar Agora`;
    }
  }

  plans.forEach(plan => {
    plan.addEventListener('click', () => {
      plans.forEach(p => p.classList.remove('selected'));
      plan.classList.add('selected');
      plan.querySelector('input').checked = true;

      const price  = plan.dataset.price;
      const period = plan.dataset.period;
      const type   = plan.dataset.type;

      if (priceEl)  priceEl.textContent  = price;
      if (periodEl) periodEl.textContent  = period;
      updateBuyBtn(type);
    });
  });

});
