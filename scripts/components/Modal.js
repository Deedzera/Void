/**
 * VOID — Modal Component
 * Generic overlay modal with open/close animation.
 *
 * Usage:
 *   // Create a modal once
 *   const buyModal = Modal.create('buy-modal', {
 *     title: 'Confirm Purchase',
 *     bodyHtml: '<p>Are you sure you want to buy this license?</p>',
 *     confirmLabel: 'Buy Now',
 *     cancelLabel: 'Cancel',
 *     onConfirm: () => { ... },
 *     onCancel: () => { ... }
 *   });
 *
 *   // Open / close programmatically
 *   buyModal.open();
 *   buyModal.close();
 *
 *   // Or use data attributes on any button:
 *   // <button data-modal-open="buy-modal">Buy</button>
 */

const Modal = (() => {

  function create(id, props = {}) {
    const {
      title        = 'Modal',
      bodyHtml     = '',
      confirmLabel = 'Confirm',
      cancelLabel  = 'Cancel',
      onConfirm    = null,
      onCancel     = null,
      showFooter   = true,
    } = props;

    // Remove existing instance with same id
    const existing = document.getElementById(`modal-${id}`);
    if (existing) existing.remove();

    // Build DOM
    const overlay = document.createElement('div');
    overlay.id = `modal-${id}`;
    overlay.className = 'modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', `modal-title-${id}`);

    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title-${id}">${title}</h2>
          <button class="modal-close" aria-label="Close modal" data-modal-close>
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${showFooter ? `
        <div class="modal-footer">
          <button class="btn btn-ghost" data-modal-cancel>${cancelLabel}</button>
          <button class="btn btn-primary" data-modal-confirm>${confirmLabel}</button>
        </div>` : ''}
      </div>
    `;

    document.body.appendChild(overlay);

    // Event wiring
    const confirmBtn = overlay.querySelector('[data-modal-confirm]');
    const cancelBtn  = overlay.querySelector('[data-modal-cancel]');
    const closeBtn   = overlay.querySelector('[data-modal-close]');

    const _close = () => {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    const _open = () => {
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      // Trap focus to modal
      setTimeout(() => overlay.querySelector('button')?.focus(), 50);
    };

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        if (onConfirm) onConfirm();
        _close();
      });
    }

    [cancelBtn, closeBtn].forEach(btn => {
      if (btn) btn.addEventListener('click', () => {
        if (onCancel) onCancel();
        _close();
      });
    });

    // Close on backdrop click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        if (onCancel) onCancel();
        _close();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        if (onCancel) onCancel();
        _close();
      }
    });

    return { open: _open, close: _close, el: overlay };
  }

  // Wire up any [data-modal-open="modal-id"] buttons automatically
  function initTriggers() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-modal-open]');
      if (!trigger) return;
      const id = trigger.dataset.modalOpen;
      const overlay = document.getElementById(`modal-${id}`);
      if (overlay) overlay.classList.add('is-open');
    });
  }

  return { create, initTriggers };
})();
