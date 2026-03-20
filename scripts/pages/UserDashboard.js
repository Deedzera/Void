/* ── Spin keyframe (loading indicator) ─────────────────── */
const _spinSheet = new CSSStyleSheet();
_spinSheet.replaceSync('@keyframes spin { to { transform: rotate(360deg); } }');
document.adoptedStyleSheets = [...document.adoptedStyleSheets, _spinSheet];

/* ── Mock data — replace with real API call ─────────────── */
const MOCK_APPS = [
  {
    id:          'void-executor',
    name:        'Void Executor',
    icon:        'terminal',
    status:      'Ativa',
    key:         'VOID-A3F8-9KXQ-82F1',
    expiryDays:  12,
    totalDays:   30,
    downloadUrl: '#',
    hwidStatus:  'Vinculado',
    hwidResetsLeft:      1,
    maxHwidResets:       2,
    hwidResetCooldownDays: 7,
    renewUrl:    '../../Pages/product.html',
  },
  {
    id:          'void-spoofer',
    name:        'Void Spoofer',
    icon:        'shield',
    status:      'Ativa',
    key:         'VOID-B7C2-1LMN-44A9',
    expiryDays:  -1,        // lifetime
    totalDays:   1,
    downloadUrl: '#',
    hwidStatus:  'Livre',
    hwidResetsLeft:      2,
    maxHwidResets:       2,
    hwidResetCooldownDays: 7,
    renewUrl:    '../../Pages/product.html',
  },
  {
    id:          'void-macro',
    name:        'Void Macro Pro',
    icon:        'keyboard',
    status:      'Expirada',
    key:         'VOID-D5E1-3FGH-77B3',
    expiryDays:  0,
    totalDays:   30,
    downloadUrl: '#',
    hwidStatus:  'Vinculado',
    hwidResetsLeft:      0,
    maxHwidResets:       2,
    hwidResetCooldownDays: 7,
    renewUrl:    '../../Pages/product.html',
  },
  {
    id:          'void-analytics',
    name:        'Void Analytics',
    icon:        'bar_chart',
    status:      'Pendente',
    key:         'VOID-F9G4-5HIJ-13C7',
    expiryDays:  5,
    totalDays:   30,
    downloadUrl: '#',
    hwidStatus:  'Livre',
    hwidResetsLeft:      2,
    maxHwidResets:       2,
    hwidResetCooldownDays: 7,
    renewUrl:    '../../Pages/product.html',
  },
];

/* ── Init sidebar ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  if (typeof Sidebar !== 'undefined') {
    Sidebar.init('#void-sidebar', {
      brand:    { name: 'VOID', sub: 'Portal v2.0' },
      navItems: [
        { label: 'Dashboard', icon: 'dashboard',    href: 'user_dashboard.html', active: true },
        { label: 'Perfil',    icon: 'person',       href: 'user_profile.html' },
        { label: 'Catálogo',  icon: 'storefront',   href: '../../Pages/catalogue.html' },
        { label: 'Suporte',   icon: 'help_outline', href: '#' },
      ],
      upgradeCta:  'Explorar Catálogo',
      upgradeHref: '../../Pages/catalogue.html',
    });
  }

  /* Render app cards */
  if (typeof UserAppCard !== 'undefined') {
    UserAppCard.renderAll('#apps-grid', MOCK_APPS);
  }

  /* Search filter */
  const searchInput = document.getElementById('search-apps');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('#apps-grid .uc-card').forEach(card => {
        const name = card.querySelector('.uc-card__name')?.textContent.toLowerCase() || '';
        card.style.display = name.includes(q) ? '' : 'none';
      });
    });
  }

  /* Redeem key */
  document.getElementById('btn-redeem-key')?.addEventListener('click', () => {
    if (typeof Modal !== 'undefined') {
      Modal.show({
        title: 'Resgatar Chave',
        bodyHtml: `
          <div class="form-group">
            <label class="form-label">Chave de Licença</label>
            <input type="text" id="redeem-input" class="input"
                   placeholder="VOID-XXXX-XXXX-XXXX" autocomplete="off"
                   style="font-family:var(--font-mono); letter-spacing:0.08em;">
          </div>`,
        confirmLabel: 'Resgatar',
        onConfirm: () => {
          const val = document.getElementById('redeem-input')?.value?.trim();
          if (val && typeof Toast !== 'undefined') Toast.show('Chave resgatada com sucesso!', 'success');
        },
      });
    }
  });

});
