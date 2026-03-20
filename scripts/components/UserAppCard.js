/**
 * VOID — UserAppCard Component v2
 * Renders rich license/app cards for the user dashboard.
 *
 * Usage:
 *   UserAppCard.renderAll('#apps-grid', apps);
 *
 * Data shape per app:
 * {
 *   id: 'void-executor',
 *   name: 'Void Executor',
 *   icon: 'terminal',
 *   status: 'Ativa',           // 'Ativa' | 'Expirada' | 'Pendente'
 *   key: 'VOID-XXXX-XXXX-82F1',
 *   expiryDays: 12,            // days left; -1 = never expires
 *   totalDays: 30,             // total days of license
 *   downloadUrl: '#',
 *   hwidStatus: 'Vinculado',   // 'Vinculado' | 'Livre'
 *   hwidResetsLeft: 2,         // resets available in current window
 *   maxHwidResets: 2,
 *   hwidResetCooldownDays: 7,
 *   renewUrl: '../../Pages/product.html',
 * }
 */

const UserAppCard = (() => {

  /* ── helpers ──────────────────────────────────────────────── */

  function _badge(status) {
    const map = {
      'Ativa':    { cls: 'badge-success', glow: '#2dd4a0' },
      'Expirada': { cls: 'badge-danger',  glow: '#f87171' },
      'Pendente': { cls: 'badge-warning', glow: '#f59e54' },
    };
    return map[status] || { cls: 'badge-muted', glow: 'transparent' };
  }

  function _progressColor(days) {
    if (days < 0) return 'var(--color-primary)'; // lifetime
    if (days <= 3) return 'var(--color-danger)';
    if (days <= 7) return 'var(--color-warning)';
    return 'var(--color-primary)';
  }

  function _expiryLabel(days) {
    if (days < 0)  return '<span class="uc-expiry-val lifetime">Vitalício</span>';
    if (days === 0) return '<span class="uc-expiry-val danger">Expira hoje</span>';
    if (days === 1) return '<span class="uc-expiry-val warning">Falta 1 dia</span>';
    if (days <= 7)  return `<span class="uc-expiry-val warning">Faltam ${days} dias</span>`;
    return `<span class="uc-expiry-val primary">Faltam ${days} dias</span>`;
  }

  /* ── single card ──────────────────────────────────────────── */

  function render(data) {
    const {
      id             = '',
      name           = 'Software',
      icon           = 'package_2',
      status         = 'Pendente',
      key            = 'XXXX-XXXX-XXXX-XXXX',
      expiryDays     = 0,
      totalDays      = 30,
      downloadUrl    = '#',
      hwidStatus     = 'Livre',
      hwidResetsLeft = 0,
      maxHwidResets  = 2,
      hwidResetCooldownDays = 7,
      renewUrl       = '../../Pages/product.html',
    } = data;

    const badge        = _badge(status);
    const isExpired    = status === 'Expirada';
    const isExpiringSoon = !isExpired && expiryDays >= 0 && expiryDays <= 7;
    const showRenew    = isExpired || isExpiringSoon;

    const progress     = expiryDays < 0 ? 100 : totalDays > 0
      ? Math.max(0, Math.min(100, (expiryDays / totalDays) * 100))
      : 0;
    const progressClr  = _progressColor(expiryDays);

    const hwidBound    = hwidStatus === 'Vinculado';
    const hwidIcon     = hwidBound ? 'lock' : 'lock_open';
    const hwidBadgeCls = hwidBound ? 'badge-primary' : 'uc-badge-free';
    const canReset     = hwidResetsLeft > 0;
    const resetDisabledAttr = canReset ? '' : 'disabled';

    return `
    <article class="uc-card${isExpired ? ' uc-card--expired' : ''}${showRenew && !isExpired ? ' uc-card--expiring' : ''}"
             data-app-id="${id}" role="region" aria-label="Licença: ${name}">

      <!-- Glow orb -->
      <div class="uc-card__orb" aria-hidden="true"></div>

      <!-- ── Header ─────────────────────────── -->
      <div class="uc-card__header">
        <div class="uc-card__identity">
          <div class="uc-icon-wrap" aria-hidden="true">
            <span class="material-symbols-outlined">${icon}</span>
          </div>
          <div>
            <h3 class="uc-card__name">${name}</h3>
            <span class="badge uc-status-badge ${badge.cls}" style="--glow-clr:${badge.glow}">
              <span class="uc-pulse-dot" aria-hidden="true"></span>
              ${status}
            </span>
          </div>
        </div>

        <!-- HWID pill -->
        <div class="uc-hwid-pill" title="Hardware ID">
          <span class="material-symbols-outlined" style="font-size:0.9rem;">${hwidIcon}</span>
          <span class="badge ${hwidBadgeCls}" style="font-size:0.65rem;">${hwidStatus}</span>
        </div>
      </div>

      <!-- ── License Key ────────────────────── -->
      <div class="uc-key-section">
        <p class="uc-label">Chave de Acesso</p>
        <div class="uc-key-row">
          <code class="uc-key-val" id="key-${id}" aria-label="Chave de licença">${key}</code>
          <button class="btn btn-icon btn-sm uc-copy-btn"
                  data-key="${key}"
                  aria-label="Copiar chave">
            <span class="material-symbols-outlined">content_copy</span>
          </button>
        </div>
      </div>

      <!-- ── Time remaining ─────────────────── -->
      <div class="uc-expiry-section">
        <div class="uc-expiry-row">
          <p class="uc-label">Tempo Restante</p>
          ${_expiryLabel(expiryDays)}
        </div>
        <div class="uc-progress-bg">
          <div class="uc-progress-fill"
               style="width:${progress}%; background:${progressClr}; box-shadow: 0 0 10px ${progressClr}66;">
          </div>
        </div>
      </div>

      <!-- ── HWID Management ────────────────── -->
      <div class="uc-hwid-section">
        <div class="uc-hwid-header">
          <span class="material-symbols-outlined" style="font-size:1rem; color:var(--color-text-muted);">fingerprint</span>
          <span class="uc-label" style="margin:0;">Gestão de HWID</span>
          <span class="uc-hwid-quota ${canReset ? '' : 'uc-hwid-quota--empty'}">
            ${hwidResetsLeft}/${maxHwidResets} resets disponíveis
          </span>
        </div>
        <button class="btn btn-ghost btn-sm uc-reset-btn"
                data-app-id="${id}"
                ${resetDisabledAttr}
                aria-label="Resetar HWID">
          <span class="material-symbols-outlined" style="font-size:1rem;">reset_wrench</span>
          Reset HWID
          ${!canReset ? `<span class="uc-badge-free" style="margin-left:4px;font-size:0.6rem;">LIMITE</span>` : ''}
        </button>
        ${!canReset ? `
        <p class="uc-hwid-note">
          Resets esgotados. Renova a cada ${hwidResetCooldownDays} dias ou 
          <a href="${renewUrl}" class="uc-link">compra um reset extra</a>.
        </p>` : `
        <p class="uc-hwid-note">
          Máx. ${maxHwidResets} resets a cada ${hwidResetCooldownDays} dias.
        </p>`}
      </div>

      <!-- ── Actions ───────────────────────── -->
      <div class="uc-actions">
        <a href="${downloadUrl}"
           class="btn btn-primary uc-btn-download"
           ${downloadUrl === '#' ? 'aria-disabled="true"' : ''}
           aria-label="Descarregar ${name}">
          <span class="material-symbols-outlined">download</span>
          Download
        </a>
        ${showRenew ? `
        <a href="${renewUrl}" class="btn btn-secondary uc-btn-renew" aria-label="Renovar licença">
          <span class="material-symbols-outlined">autorenew</span>
          ${isExpired ? 'Reativar' : 'Renovar'}
        </a>` : ''}
      </div>

    </article>`;
  }

  /* ── bind events ──────────────────────────────────────────── */

  function _bindEvents(container) {

    // Copy key buttons
    container.querySelectorAll('.uc-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const keyVal = btn.dataset.key;
        navigator.clipboard.writeText(keyVal).then(() => {
          const icon = btn.querySelector('.material-symbols-outlined');
          const orig = icon.textContent;
          icon.textContent = 'check_circle';
          btn.style.color = 'var(--color-success)';
          setTimeout(() => {
            icon.textContent = orig;
            btn.style.color = '';
          }, 1800);
          if (typeof Toast !== 'undefined') Toast.show('Chave copiada!', 'success');
        }).catch(() => {
          if (typeof Toast !== 'undefined') Toast.show('Falha ao copiar.', 'danger');
        });
      });
    });

    // Reset HWID buttons
    container.querySelectorAll('.uc-reset-btn:not([disabled])').forEach(btn => {
      btn.addEventListener('click', () => {
        const appId = btn.dataset.appId;
        if (typeof Modal !== 'undefined') {
          Modal.show({
            title: 'Confirmar Reset de HWID',
            bodyHtml: `
              <p style="color:var(--color-text-muted); line-height:1.6;">
                Tens a certeza que queres limpar o HWID vinculado a esta licença?<br>
                Após o reset, o software pode ser activado noutro dispositivo.
              </p>
              <p class="mt-4" style="font-size:var(--text-xs); color:var(--color-warning);">
                ⚠️ Cada reset conta para o teu limite disponível.
              </p>`,
            confirmLabel: 'Sim, Resetar',
            confirmClass: 'btn-danger',
            onConfirm: () => {
              // Replace with real API call
              const card = container.querySelector(`[data-app-id="${appId}"]`);
              if (card) {
                const quotaEl = card.querySelector('.uc-hwid-quota');
                if (quotaEl) quotaEl.textContent = 'Processando…';
              }
              if (typeof Toast !== 'undefined') Toast.show('HWID resetado com sucesso!', 'success');
            },
          });
        } else {
          if (confirm('Resetar HWID desta licença?')) {
            if (typeof Toast !== 'undefined') Toast.show('HWID resetado!', 'success');
          }
        }
      });
    });
  }

  /* ── public API ───────────────────────────────────────────── */

  function renderAll(selector, items = []) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = items.length
      ? items.map(render).join('')
      : `<div class="uc-empty">
           <span class="material-symbols-outlined" style="font-size:3rem; opacity:.3;">inbox</span>
           <p class="text-muted mt-4">Nenhum software activo encontrado.</p>
         </div>`;
    _bindEvents(container);
  }

  return { render, renderAll };
})();
