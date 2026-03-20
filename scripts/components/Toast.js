/**
 * VOID — Toast Component
 * Lightweight notification system.
 *
 * Usage:
 *   Toast.show('License activated!', 'success');
 *   Toast.show('Payment failed.', 'error');
 *   Toast.show('Checking key…', 'info');
 *
 * Options:
 *   Toast.show(message, type, duration)
 *   - type: 'success' | 'error' | 'info'
 *   - duration: milliseconds (default 3500)
 */

const Toast = (() => {

  let _container = null;

  function _getContainer() {
    if (!_container) {
      _container = document.createElement('div');
      _container.id = 'toast-container';
      _container.setAttribute('role', 'alert');
      _container.setAttribute('aria-live', 'polite');
      document.body.appendChild(_container);
    }
    return _container;
  }

  const _icons = {
    success: 'check_circle',
    error:   'error',
    info:    'info',
  };

  function show(message, type = 'info', duration = 3500) {
    const container = _getContainer();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="material-symbols-outlined" style="font-size:1rem;" aria-hidden="true">${_icons[type] || 'info'}</span>
      <span>${message}</span>
      <button style="margin-left: auto; background: none; border: none; cursor: pointer; color: inherit; opacity: 0.6; line-height:1;" aria-label="Dismiss">
        <span class="material-symbols-outlined" style="font-size:0.9rem;">close</span>
      </button>
    `;

    // Dismiss on click
    toast.querySelector('button').addEventListener('click', () => _remove(toast));

    container.appendChild(toast);

    // Auto-remove
    setTimeout(() => _remove(toast), duration);
  }

  function _remove(toast) {
    if (!toast.parentNode) return;
    toast.style.animation = 'toast-out 0.2s ease forwards';
    setTimeout(() => toast.remove(), 200);
  }

  return { show };
})();

// ── Add toast-out keyframe once ────────────────────────────
const _toastStyle = document.createElement('style');
_toastStyle.textContent = `
  @keyframes toast-out {
    from { opacity: 1; transform: translateX(0);    }
    to   { opacity: 0; transform: translateX(20px); }
  }
`;
document.head.appendChild(_toastStyle);
