/**
 * VOID — Checkout Component v2
 * Premium multi-step checkout modal (3 steps):
 *   1. Resumo    — product summary + order details
 *   2. Pagamento — card / free link
 *   3. Confirmação — license key + next steps
 *
 * Usage:
 *   Checkout.open({ productName, licenseName, licenseValue, price });
 */

const Checkout = (() => {

  let _overlay = null;

  /* ─── Inline styles injected once ──────────────────────────── */
  function _injectStyles() {
    if (document.getElementById('checkout-styles')) return;
    const s = document.createElement('style');
    s.id = 'checkout-styles';
    s.textContent = `

/* ══════════════════════════════════════════════════
   CHECKOUT MODAL — PREMIUM REDESIGN
══════════════════════════════════════════════════ */

/* Overlay */
.co-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal, 200);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(4, 12, 13, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease;
}
.co-overlay.is-open {
  opacity: 1;
  pointer-events: all;
}

/* Shell */
.co-shell {
  position: relative;
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(145deg, rgba(8,22,25,0.96) 0%, rgba(5,14,16,0.98) 100%);
  border: 1px solid rgba(0,229,255,0.18);
  border-radius: 24px;
  box-shadow: 0 32px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,229,255,0.06), 0 0 60px rgba(0,229,255,0.06);
  overflow: hidden;
  transform: translateY(20px) scale(0.975);
  transition: transform 0.32s cubic-bezier(.22,1,.36,1), opacity 0.28s ease;
}
.co-overlay.is-open .co-shell {
  transform: translateY(0) scale(1);
}

/* Accent line top */
.co-shell::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.7) 40%, rgba(0,229,255,0.7) 60%, transparent 100%);
  border-radius: 24px 24px 0 0;
  z-index: 1;
}

/* Subtle grid bg */
.co-shell::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,229,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,229,255,0.025) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
  border-radius: inherit;
}

/* Close button */
.co-close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(0,229,255,0.14);
  background: rgba(0,229,255,0.06);
  color: var(--color-text-dim, #4d717a);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.16s ease;
}
.co-close:hover {
  border-color: rgba(0,229,255,0.35);
  color: var(--color-primary, #00e5ff);
  background: rgba(0,229,255,0.12);
}
.co-close .material-symbols-outlined { font-size: 1.1rem; }

/* ── Header ─────────────────────────────────── */
.co-header {
  padding: 28px 28px 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  position: relative;
  z-index: 1;
}
.co-header__icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(0,229,255,0.12);
  border: 1px solid rgba(0,229,255,0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary, #00e5ff);
  box-shadow: 0 0 18px rgba(0,229,255,0.18);
  flex-shrink: 0;
}
.co-header__icon .material-symbols-outlined { font-size: 1.4rem; }
.co-header__text { flex: 1; }
.co-header__title {
  font-size: 1.2rem;
  font-weight: 900;
  color: var(--color-text, #eef4f7);
  letter-spacing: -0.01em;
  margin-bottom: 2px;
}
.co-header__sub {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-dim, #4d717a);
}

/* ── Step indicator ─────────────────────────── */
.co-steps {
  display: flex;
  align-items: center;
  padding: 0 28px 20px;
  gap: 0;
  position: relative;
  z-index: 1;
}
.co-step {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}
.co-step:last-child { flex: none; }
.co-step__bubble {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid rgba(0,229,255,0.15);
  background: rgba(5,14,16,0.8);
  color: var(--color-text-dim, #4d717a);
  font-size: 0.75rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.22s ease;
}
.co-step__bubble.active {
  border-color: var(--color-primary, #00e5ff);
  background: rgba(0,229,255,0.14);
  color: var(--color-primary, #00e5ff);
  box-shadow: 0 0 14px rgba(0,229,255,0.28);
}
.co-step__bubble.done {
  border-color: #2dd4a0;
  background: rgba(45,212,160,0.14);
  color: #2dd4a0;
}
.co-step__label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-dim, #4d717a);
  transition: color 0.22s ease;
  white-space: nowrap;
}
.co-step__label.active { color: var(--color-primary, #00e5ff); }
.co-step__label.done   { color: #2dd4a0; }
.co-step-line {
  flex: 1;
  height: 2px;
  background: rgba(0,229,255,0.08);
  margin: 0 8px;
  border-radius: 2px;
  overflow: hidden;
  position: relative;
}
.co-step-line__fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #00b4cc, #00e5ff);
  border-radius: 2px;
  transition: width 0.4s ease;
}

/* ── Body (scrollable) ──────────────────────── */
.co-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 28px;
  scrollbar-width: thin;
  scrollbar-color: rgba(0,229,255,0.15) transparent;
  position: relative;
  z-index: 1;
}
.co-body::-webkit-scrollbar        { width: 4px; }
.co-body::-webkit-scrollbar-thumb  { background: rgba(0,229,255,0.18); border-radius: 4px; }
.co-body::-webkit-scrollbar-track  { background: transparent; }

/* ── Panels ─────────────────────────────────── */
.co-panel {
  display: none;
  flex-direction: column;
  gap: 16px;
  animation: coFadeIn 0.3s ease;
}
.co-panel.is-active { display: flex; }
@keyframes coFadeIn {
  from { opacity: 0; transform: translateX(12px); }
  to   { opacity: 1; transform: translateX(0); }
}

/* ── Summary items ──────────────────────────── */
.co-summary {
  background: rgba(0,229,255,0.03);
  border: 1px solid rgba(0,229,255,0.10);
  border-radius: 14px;
  overflow: hidden;
}
.co-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0,229,255,0.06);
  font-size: 0.85rem;
}
.co-summary-row:last-child { border-bottom: none; }
.co-summary-row span { color: var(--color-text-dim, #4d717a); font-weight: 500; }
.co-summary-row strong { color: var(--color-text, #eef4f7); font-weight: 700; }

/* Total */
.co-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(0,229,255,0.06);
  border: 1px solid rgba(0,229,255,0.16);
}
.co-total__label {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted, #8ba5ad);
}
.co-total__amount {
  font-size: 1.6rem;
  font-weight: 900;
  font-family: var(--font-mono, monospace);
  color: var(--color-primary, #00e5ff);
  text-shadow: 0 0 16px rgba(0,229,255,0.4);
}

/* Secure stripe */
.co-secure {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(45,212,160,0.05);
  border: 1px solid rgba(45,212,160,0.14);
  border-radius: 10px;
  font-size: 0.75rem;
  color: var(--color-text-muted, #8ba5ad);
}
.co-secure .material-symbols-outlined { font-size: 1rem; color: #2dd4a0; flex-shrink: 0; }

/* ── Payment methods ────────────────────────── */
.co-pay-methods {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 4px;
}
.co-pay-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 14px 12px;
  border-radius: 14px;
  border: 1.5px solid rgba(0,229,255,0.12);
  background: rgba(0,229,255,0.03);
  color: var(--color-text-dim, #4d717a);
  font-family: var(--font-sans, sans-serif);
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.18s ease;
  text-align: center;
}
.co-pay-btn .material-symbols-outlined { font-size: 1.4rem; }
.co-pay-btn:hover {
  border-color: rgba(0,229,255,0.28);
  color: var(--color-text-muted, #8ba5ad);
  background: rgba(0,229,255,0.06);
}
.co-pay-btn.active {
  border-color: var(--color-primary, #00e5ff);
  background: rgba(0,229,255,0.10);
  color: var(--color-primary, #00e5ff);
  box-shadow: 0 0 18px rgba(0,229,255,0.14);
}

/* Separator */
.co-or {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-dim, #4d717a);
}
.co-or::before, .co-or::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(0,229,255,0.08);
}

/* Card form fields */
.co-field { display: flex; flex-direction: column; gap: 6px; }
.co-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-dim, #4d717a);
}
.co-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.co-input-wrap .material-symbols-outlined {
  position: absolute;
  left: 12px;
  font-size: 1rem;
  color: var(--color-text-dim, #4d717a);
  pointer-events: none;
  transition: color 0.16s ease;
}
.co-input {
  width: 100%;
  background: rgba(0,229,255,0.04);
  border: 1.5px solid rgba(0,229,255,0.10);
  border-radius: 10px;
  color: var(--color-text, #eef4f7);
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  padding: 11px 12px 11px 38px;
  outline: none;
  transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}
.co-input::placeholder { color: var(--color-text-dim, #4d717a); font-family: var(--font-sans, sans-serif); }
.co-input:focus {
  border-color: rgba(0,229,255,0.40);
  background: rgba(0,229,255,0.07);
  box-shadow: 0 0 0 3px rgba(0,229,255,0.08);
}
.co-input:focus ~ .material-symbols-outlined,
.co-input-wrap:focus-within .material-symbols-outlined { color: var(--color-primary, #00e5ff); }
.co-input-simple {
  background: rgba(0,229,255,0.04);
  border: 1.5px solid rgba(0,229,255,0.10);
  border-radius: 10px;
  color: var(--color-text, #eef4f7);
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  padding: 11px 12px;
  outline: none;
  width: 100%;
  transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}
.co-input-simple:focus {
  border-color: rgba(0,229,255,0.40);
  background: rgba(0,229,255,0.07);
  box-shadow: 0 0 0 3px rgba(0,229,255,0.08);
}
.co-input-simple::placeholder { color: var(--color-text-dim, #4d717a); }

/* Shortener info box */
.co-link-box {
  background: rgba(0,229,255,0.04);
  border: 1px solid rgba(0,229,255,0.14);
  border-radius: 14px;
  padding: 18px;
}
.co-link-box__head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.co-link-box__head .material-symbols-outlined { color: var(--color-primary, #00e5ff); font-size: 1.05rem; }
.co-link-box__head p { font-weight: 700; font-size: 0.85rem; color: var(--color-text, #eef4f7); }
.co-link-box ol {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--color-text-muted, #8ba5ad);
  list-style: none;
  padding: 0;
  counter-reset: steps;
}
.co-link-box ol li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  counter-increment: steps;
}
.co-link-box ol li::before {
  content: counter(steps);
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0,229,255,0.12);
  border: 1px solid rgba(0,229,255,0.20);
  color: var(--color-primary, #00e5ff);
  font-size: 0.65rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* ── Confirmation ───────────────────────────── */
.co-success-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(45,212,160,0.10);
  border: 2px solid rgba(45,212,160,0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 4px auto 16px;
  position: relative;
  animation: coSuccessPop 0.5s cubic-bezier(.175,.885,.32,1.275) forwards;
}
@keyframes coSuccessPop {
  from { transform: scale(0.5); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}
.co-success-icon::after {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 1px solid rgba(45,212,160,0.12);
}
.co-success-icon .material-symbols-outlined { font-size: 2.2rem; color: #2dd4a0; }

.co-key-box {
  background: rgba(0,0,0,0.4);
  border: 1px solid rgba(0,229,255,0.16);
  border-radius: 12px;
  padding: 14px 16px;
  font-family: var(--font-mono, monospace);
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-primary, #00e5ff);
  text-align: center;
  letter-spacing: 0.08em;
  word-break: break-all;
  text-shadow: 0 0 12px rgba(0,229,255,0.4);
  position: relative;
  overflow: hidden;
}
.co-key-box::before {
  content: '';
  position: absolute;
  top: 0; left: -60%; width: 40%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0,229,255,0.06), transparent);
  animation: coShimmer 2.5s ease infinite;
}
@keyframes coShimmer {
  0%   { left: -60%; }
  100% { left: 120%; }
}

.co-next-steps {
  background: rgba(0,229,255,0.03);
  border: 1px solid rgba(0,229,255,0.08);
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 0.78rem;
  color: var(--color-text-muted, #8ba5ad);
  line-height: 1.8;
}
.co-next-steps strong { color: var(--color-text, #eef4f7); }

/* ── Footer nav ─────────────────────────────── */
.co-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 28px 24px;
  border-top: 1px solid rgba(0,229,255,0.07);
  position: relative;
  z-index: 1;
}
.co-btn-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid rgba(0,229,255,0.12);
  background: transparent;
  color: var(--color-text-dim, #4d717a);
  font-family: var(--font-sans, sans-serif);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.16s ease;
}
.co-btn-back:hover {
  border-color: rgba(0,229,255,0.28);
  color: var(--color-text-muted, #8ba5ad);
  background: rgba(0,229,255,0.04);
}
.co-btn-next {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #00b4cc 0%, #00e5ff 100%);
  color: #040c0d;
  font-family: var(--font-sans, sans-serif);
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 0 22px rgba(0,229,255,0.30);
  transition: all 0.18s ease;
  margin-left: auto;
}
.co-btn-next:hover {
  box-shadow: 0 0 36px rgba(0,229,255,0.50);
  transform: translateY(-1px);
}
.co-btn-next .material-symbols-outlined { font-size: 1rem; }
.co-btn-confirm {
  background: linear-gradient(135deg, #14855a 0%, #2dd4a0 100%);
  box-shadow: 0 0 22px rgba(45,212,160,0.28);
}
.co-btn-confirm:hover { box-shadow: 0 0 38px rgba(45,212,160,0.48); }

/* Copy button */
.co-copy-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 9px;
  margin-top: 8px;
  border-radius: 9px;
  border: 1px solid rgba(0,229,255,0.14);
  background: rgba(0,229,255,0.04);
  color: var(--color-text-dim, #4d717a);
  font-family: var(--font-sans, sans-serif);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.16s ease;
}
.co-copy-btn:hover {
  border-color: rgba(0,229,255,0.30);
  color: var(--color-primary, #00e5ff);
  background: rgba(0,229,255,0.07);
}
.co-copy-btn .material-symbols-outlined { font-size: 0.9rem; }

/* Dashboard btn */
.co-dash-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  background: linear-gradient(135deg, #00b4cc, #00e5ff);
  color: #040c0d;
  font-weight: 800;
  font-size: 0.9rem;
  text-decoration: none;
  font-family: var(--font-sans, sans-serif);
  box-shadow: 0 0 22px rgba(0,229,255,0.30);
  transition: all 0.18s ease;
}
.co-dash-btn:hover {
  box-shadow: 0 0 38px rgba(0,229,255,0.50);
  transform: translateY(-1px);
}
.co-dash-btn .material-symbols-outlined { font-size: 1rem; }

/* Misc */
.co-flex-row { display: flex; gap: 12px; }
.co-flex-row > * { flex: 1; }
.co-flex-row > *:last-child:nth-child(2) { max-width: 96px; flex: none; }
.co-section-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-dim, #4d717a);
  margin-bottom: -4px;
}

/* ── Mobile Adaptaions (Bottom Sheet) ───────── */
@media (max-width: 600px) {
  .co-overlay { padding: 0; align-items: flex-end; }
  .co-shell {
    max-height: 92vh;
    border-radius: 28px 28px 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    transform: translateY(100%);
  }
  .co-overlay.is-open .co-shell { transform: translateY(0); }
  .co-header, .co-steps, .co-body, .co-footer { padding-left: 20px; padding-right: 20px; }
  .co-header { padding-top: 24px; padding-bottom: 16px; }
  .co-steps { padding-bottom: 16px; }
  .co-close { top: 16px; right: 16px; background: rgba(0,229,255,0.08); }

  /* Condense step indicator */
  .co-step { flex: none; }
  .co-step__label { display: none; }
  .co-step__label.active { display: inline-block; font-size: 0.65rem; }
  .co-step-line { margin: 0 4px; }

  /* Content */
  .co-total__amount { font-size: 1.4rem; }
  .co-summary-row, .co-total { padding-left: 12px; padding-right: 12px; }
  .co-flex-row { flex-direction: column; gap: 12px; }
  .co-flex-row > *:last-child:nth-child(2) { max-width: 100%; }

  /* Footer btns stacking */
  .co-footer { flex-direction: column-reverse; gap: 8px; padding-top: 16px; padding-bottom: 32px; }
  .co-footer > button { width: 100%; justify-content: center; }
  .co-btn-next { margin-left: 0; }
}
    `;
    document.head.appendChild(s);
  }

  /* ─── Build modal HTML ──────────────────────────────────── */
  function _buildHTML() {
    return `
      <div class="co-overlay" id="checkout-overlay" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div class="co-shell">

          <!-- Close -->
          <button class="co-close" id="checkout-close" aria-label="Fechar">
            <span class="material-symbols-outlined">close</span>
          </button>

          <!-- Header -->
          <div class="co-header">
            <div class="co-header__icon">
              <span class="material-symbols-outlined">bolt</span>
            </div>
            <div class="co-header__text">
              <p class="co-header__title" id="checkout-title">Checkout Seguro</p>
              <p class="co-header__sub">🔒 Encriptação SSL · Entrega Instantânea</p>
            </div>
          </div>

          <!-- Step indicators -->
          <div class="co-steps" aria-label="Progresso do checkout">
            <div class="co-step">
              <div class="co-step__bubble active" id="co-bubble-1">1</div>
              <span class="co-step__label active" id="co-label-1">Resumo</span>
            </div>
            <div class="co-step-line"><div class="co-step-line__fill" id="co-line-1"></div></div>
            <div class="co-step">
              <div class="co-step__bubble" id="co-bubble-2">2</div>
              <span class="co-step__label" id="co-label-2">Pagamento</span>
            </div>
            <div class="co-step-line"><div class="co-step-line__fill" id="co-line-2"></div></div>
            <div class="co-step">
              <div class="co-step__bubble" id="co-bubble-3">3</div>
              <span class="co-step__label" id="co-label-3">Confirmação</span>
            </div>
          </div>

          <!-- Scrollable body -->
          <div class="co-body">

            <!-- ── STEP 1: Resumo ─────────────────────────── -->
            <div class="co-panel is-active" id="co-step-1">
              <p class="co-section-label">Resumo do Pedido</p>

              <div class="co-summary">
                <div class="co-summary-row">
                  <span>Produto</span>
                  <strong id="co-product">—</strong>
                </div>
                <div class="co-summary-row">
                  <span>Licença</span>
                  <strong id="co-license">—</strong>
                </div>
                <div class="co-summary-row">
                  <span>Duração</span>
                  <strong id="co-duration">—</strong>
                </div>
                <div class="co-summary-row">
                  <span>Suporte</span>
                  <strong>24/7 Premium</strong>
                </div>
              </div>

              <div class="co-total">
                <div>
                  <p class="co-total__label">Total a Pagar</p>
                </div>
                <span class="co-total__amount" id="co-total">—</span>
              </div>

              <div class="co-secure">
                <span class="material-symbols-outlined">verified_user</span>
                <p>Pagamento seguro com encriptação SSL. As tuas informações estão protegidas e nunca são partilhadas.</p>
              </div>
            </div>

            <!-- ── STEP 2: Pagamento ──────────────────────── -->
            <div class="co-panel" id="co-step-2">
              <p class="co-section-label">Método de Pagamento</p>

              <div class="co-pay-methods">
                <button class="co-pay-btn active" id="pay-card" type="button">
                  <span class="material-symbols-outlined">credit_card</span>
                  Cartão
                </button>
                <button class="co-pay-btn" id="pay-link" type="button">
                  <span class="material-symbols-outlined">link</span>
                  Grátis (Link)
                </button>
              </div>

              <!-- Card form -->
              <div id="card-form" style="display:flex; flex-direction:column; gap:12px;">
                <div class="co-field">
                  <label class="co-label" for="card-name">Nome no Cartão</label>
                  <div class="co-input-wrap">
                    <span class="material-symbols-outlined">person</span>
                    <input class="co-input" id="card-name" type="text" placeholder="Nome completo" autocomplete="cc-name">
                  </div>
                </div>
                <div class="co-field">
                  <label class="co-label" for="card-number">Número do Cartão</label>
                  <div class="co-input-wrap">
                    <span class="material-symbols-outlined">credit_card</span>
                    <input class="co-input" id="card-number" type="text" placeholder="0000 0000 0000 0000" maxlength="19" autocomplete="cc-number" inputmode="numeric">
                  </div>
                </div>
                <div class="co-flex-row">
                  <div class="co-field">
                    <label class="co-label" for="card-exp">Validade</label>
                    <input class="co-input-simple" id="card-exp" type="text" placeholder="MM/AA" maxlength="5" autocomplete="cc-exp">
                  </div>
                  <div class="co-field" style="max-width:96px;">
                    <label class="co-label" for="card-cvv">CVV</label>
                    <input class="co-input-simple" id="card-cvv" type="text" placeholder="•••" maxlength="4" autocomplete="cc-csc" inputmode="numeric">
                  </div>
                </div>
              </div>

              <!-- Link shortener info -->
              <div id="link-info" style="display:none; flex-direction:column; gap:12px;">
                <div class="co-link-box">
                  <div class="co-link-box__head">
                    <span class="material-symbols-outlined">info</span>
                    <p>Como funciona o Acesso Gratuito</p>
                  </div>
                  <ol>
                    <li>Clica no botão abaixo para ir ao link encurtador.</li>
                    <li>Completa a verificação (visualiza o anúncio brevemente).</li>
                    <li>Serás redirecionado e a tua chave de teste será gerada.</li>
                  </ol>
                </div>
                <a href="#" class="co-dash-btn" target="_blank" rel="noopener" style="background:linear-gradient(135deg,#0a4a5a,#007a99);">
                  <span class="material-symbols-outlined">open_in_new</span>
                  Aceder ao Encurtador
                </a>
              </div>

            </div>

            <!-- ── STEP 3: Confirmação ────────────────────── -->
            <div class="co-panel" id="co-step-3">
              <div class="text-center">
                <div class="co-success-icon">
                  <span class="material-symbols-outlined">check_circle</span>
                </div>
                <h3 style="font-size:1.2rem; font-weight:900; margin-bottom:6px;">Pagamento Confirmado!</h3>
                <p style="font-size:0.82rem; color:var(--color-text-muted,#8ba5ad);">A tua licença foi gerada e está pronta a usar.</p>
              </div>

              <div>
                <p class="co-section-label" style="margin-bottom:8px;">A Tua Chave de Licença</p>
                <div class="co-key-box" id="generated-key">VOID-XXXX-XXXX-XXXX-XXXX</div>
                <button id="copy-key-btn" class="co-copy-btn">
                  <span class="material-symbols-outlined">content_copy</span>
                  Copiar Chave
                </button>
              </div>

              <div class="co-next-steps">
                <strong>Próximos passos:</strong><br>
                1. Abre a aplicação Void no teu dispositivo.<br>
                2. Introduz o teu <strong>login</strong> e a chave acima.<br>
                3. O HWID será registado automaticamente na primeira ativação.
              </div>

              <a href="../Pages/User/user_dashboard.html" class="co-dash-btn">
                <span class="material-symbols-outlined">dashboard</span>
                Ir para o Dashboard
              </a>

            </div>

          </div><!-- /co-body -->

          <!-- Footer navigation -->
          <div class="co-footer">
            <button class="co-btn-back" id="co-back" style="display:none;">
              <span class="material-symbols-outlined">arrow_back</span>
              Anterior
            </button>
            <button class="co-btn-next" id="co-next">
              Próximo
              <span class="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

        </div><!-- /co-shell -->
      </div>
    `;
  }

  /* ─── State ─────────────────────────────────────────────── */
  let _step = 1;
  let _data = {};
  const TOTAL_STEPS = 3;

  function _durations() {
    return {
      '1day':    '24 Horas',
      '30days':  '30 Dias',
      'lifetime': 'Vitalício',
    };
  }

  function _generateKey() {
    const seg = () => Math.random().toString(36).substr(2, 4).toUpperCase();
    return `VOID-${seg()}-${seg()}-${seg()}-${seg()}`;
  }

  function _updateUI() {
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const bubble = document.getElementById(`co-bubble-${i}`);
      const label  = document.getElementById(`co-label-${i}`);
      if (!bubble) continue;

      bubble.classList.remove('active', 'done');
      if (label) label.classList.remove('active', 'done');

      if (i < _step) {
        bubble.classList.add('done');
        bubble.innerHTML = '<span class="material-symbols-outlined" style="font-size:0.85rem;">check</span>';
        if (label) label.classList.add('done');
      } else if (i === _step) {
        bubble.classList.add('active');
        bubble.textContent = i;
        if (label) label.classList.add('active');
      } else {
        bubble.textContent = i;
      }

      // Step line (line between step i and i+1)
      const line = document.getElementById(`co-line-${i}`);
      if (line) line.style.width = (i < _step) ? '100%' : '0%';
    }

    // Panels
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const panel = document.getElementById(`co-step-${i}`);
      if (panel) panel.classList.toggle('is-active', i === _step);
    }

    const back = document.getElementById('co-back');
    const next = document.getElementById('co-next');

    // Back btn
    if (_step === 1) {
      back.style.display = 'inline-flex';
      back.innerHTML = '<span class="material-symbols-outlined">close</span> Cancelar';
    } else if (_step > 1 && _step < TOTAL_STEPS) {
      back.style.display = 'inline-flex';
      back.innerHTML = '<span class="material-symbols-outlined">arrow_back</span> Anterior';
    } else {
      back.style.display = 'none';
    }

    // Next btn
    if (_step === TOTAL_STEPS) {
      next.style.display = 'none';
      document.getElementById('generated-key').textContent = _generateKey();
    } else if (_step === TOTAL_STEPS - 1) {
      next.innerHTML = 'Confirmar Pagamento <span class="material-symbols-outlined">check</span>';
      next.className = 'co-btn-next co-btn-confirm';
      next.style.display = 'inline-flex';
    } else {
      next.innerHTML = 'Próximo <span class="material-symbols-outlined">arrow_forward</span>';
      next.className = 'co-btn-next';
      next.style.display = 'inline-flex';
    }
  }

  function _mount() {
    if (document.getElementById('checkout-overlay')) return;
    _injectStyles();
    const wrapper = document.createElement('div');
    wrapper.innerHTML = _buildHTML();
    document.body.appendChild(wrapper.firstElementChild);
    _overlay = document.getElementById('checkout-overlay');

    // Close
    document.getElementById('checkout-close').addEventListener('click', close);
    _overlay.addEventListener('click', e => { if (e.target === _overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    // Next
    document.getElementById('co-next').addEventListener('click', () => {
      if (_step < TOTAL_STEPS) { _step++; _updateUI(); }
    });

    // Back
    document.getElementById('co-back').addEventListener('click', () => {
      if (_step > 1) { _step--; _updateUI(); }
      else            close();
    });

    // Payment method toggle
    document.getElementById('pay-card').addEventListener('click', () => {
      document.getElementById('pay-card').classList.add('active');
      document.getElementById('pay-link').classList.remove('active');
      document.getElementById('card-form').style.display = 'flex';
      document.getElementById('link-info').style.display = 'none';
    });
    document.getElementById('pay-link').addEventListener('click', () => {
      document.getElementById('pay-link').classList.add('active');
      document.getElementById('pay-card').classList.remove('active');
      document.getElementById('card-form').style.display = 'none';
      document.getElementById('link-info').style.display = 'flex';
    });

    // Card number mask
    const cardNum = document.getElementById('card-number');
    if (cardNum) {
      cardNum.addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g,'').substr(0,16);
        e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
      });
    }

    // Exp mask
    const cardExp = document.getElementById('card-exp');
    if (cardExp) {
      cardExp.addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g,'').substr(0,4);
        if (v.length >= 2) v = v.substr(0,2) + '/' + v.substr(2);
        e.target.value = v;
      });
    }

    // Copy key
    document.getElementById('copy-key-btn').addEventListener('click', () => {
      const key = document.getElementById('generated-key').textContent;
      navigator.clipboard.writeText(key).then(() => {
        if (typeof Toast !== 'undefined') Toast.show('Chave copiada!', 'success');
      });
    });
  }

  function open(opts = {}) {
    _mount();
    _step = 1;
    _data = opts;

    const durations = _durations();
    document.getElementById('co-product').textContent  = opts.productName  || 'Void Software';
    document.getElementById('co-license').textContent  = opts.licenseName  || '30 Dias';
    document.getElementById('co-duration').textContent = durations[opts.licenseValue] || opts.licenseName || '30 Dias';
    document.getElementById('co-total').textContent    = opts.price        || '—';

    _updateUI();
    _overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (_overlay) {
      _overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  return { open, close };
})();
