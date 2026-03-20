/**
 * VOID — App Bootstrapper
 * Entry point: detects the current page and initialises the relevant components.
 *
 * Load this file at the bottom of every page (before </body>), AFTER all component scripts.
 *
 * Page detection is based on <body data-page="..."> attribute.
 * Supported values: "home" | "product" | "dashboard" | "admin"
 */

document.addEventListener('DOMContentLoaded', () => {

  const page = document.body.dataset.page || 'home';

  // ── Shared nav config ──────────────────────────────────
  const isRoot = page === 'home';
  const isNested = ['dashboard', 'user-profile', 'admin', 'admin-users', 'admin-licenses'].includes(page);
  const isUserPage = ['dashboard', 'user-profile'].includes(page);
  const isAdminPage = ['admin', 'admin-users', 'admin-licenses'].includes(page);

  const prefix = isRoot ? '' : (isNested ? '../../' : '../');
  const pagesPrefix = isRoot ? 'Pages/' : (isNested ? '../' : '');
  const userPagesPrefix = isRoot ? 'Pages/User/' : (isUserPage ? '' : (isAdminPage ? '../User/' : 'User/'));
  const adminPagesPrefix = isRoot ? 'Pages/Admin/' : (isAdminPage ? '' : (isUserPage ? '../Admin/' : 'Admin/'));

  const NAV_LINKS_PUBLIC = [
    { label: 'Home',     href: isRoot ? '#' : prefix + 'index.html' },
    { label: 'Produtos',  href: page === 'catalogue' ? '#' : pagesPrefix + 'catalogue.html' },
    { label: 'Suporte',   href: page === 'support' ? '#' : pagesPrefix + 'support.html' },
    { label: 'Sobre',     href: page === 'about' ? '#' : pagesPrefix + 'about.html' },
  ];

  const FOOTER_LINKS = [
    { label: 'Privacidade', href: '#' },
    { label: 'Termos',      href: '#' },
    { label: 'Reembolsos',  href: '#' },
    { label: 'Contacto',    href: '#' },
  ];

  const FOOTER_SOCIAL = [
    { label: 'Twitter',  href: '#' },
    { label: 'Discord',  href: '#' },
    { label: 'Telegram', href: '#' },
  ];

  // ── HOME ───────────────────────────────────────────────
  if (page === 'home') {

    Header.init('#void-header', {
      navLinks: NAV_LINKS_PUBLIC,
      showSearch: false,
      loginHref: 'Pages/login.html',
      activePage: 'Home',
    });

    Footer.init('#void-footer', {
      links: FOOTER_LINKS,
      socialLinks: FOOTER_SOCIAL,
    });

    ProductCard.renderAll('#products-grid', [
      {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzalhc1GZh_idheHI3pHDzM2rh_7sH-Sph6cZE2-3BgjamLSDaQQl8CXvZT5huQML87pUP1YhCEMBYzGBkbeO3U-8AVzk2nYhKLQhF3iiZ0KnHAjxDV_G7ogW3g9VOJ1dQ41Sb1sMOdYAatH6q0gLPZaYy5tLkqB67eZXBemvQPtepnEVTjbjTgWF6vik05PctU8s7OlYObdINkFE1MqwPbe5A5Hig_EUwTbCgNCdVqAlULVNKaMjGb-i-2JJAK0LjrI7ks3fqJcg',
        name: 'Void Executor',
        desc: 'Motor de execução de alto desempenho para compatibilidade cruzada Win/Android.',
        platforms: [{ icon: 'devices', text: 'Multi' }],
        status: { color: '#2dd4a0', text: 'Operacional' },
        freeLabel: 'Free Link',
        paidPrice: '€19,99', paidLabel: 'Mensal',
        href: 'Pages/product.html', delay: 0
      },
      {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAar0O53-f5o41EOFMDq-1EAZECuyg_e170URXj0uQyb5Sw7e_OKhUiuXSbkekFJWdwS139zmgz-f0jRwErfFFM0vHm3FMz1c1BshBbYY4sZuXllTFHAYL6HCNWg8JBNsMAZmhAPuAT_Py6fcNfIKZOcujImkRAra8HPX7BN2qhdTc9N1fOCwOyVBHiJkatunVLEhiDZciKq0rOY5dBmOnQBxzD4MbKM8aHacZzcMVoQOsriyynNcQfeLLAGCRryA_acG0_LZmdB9s',
        name: 'Void Sentinel',
        desc: 'Sistema avançado de proteção de licenças com arquitetura zero-trust e validação instantânea.',
        platforms: [{ icon: 'devices', text: 'Multi' }],
        status: { color: '#2dd4a0', text: 'Operacional' },
        freeLabel: 'Free Link',
        paidPrice: '€29,99', paidLabel: 'Mensal',
        href: 'Pages/product.html', delay: 50
      },
      {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe4db-5N5wWB66i1XsIl9XeIirLZYybb5McbYhhXI2TZisVOIe9Vkc47PrZIe918tYrQY2DGu5meTN03VLWrmOlDEfyPf25ISEDzQ4P3zEXT9slxY5x6IifA6_vc7D9rwZtA71kFZEs_wyUE7RuFvT3-dhN9tA0DCmWOyG6t-VDpaERlbnQ0d61iV3_BV6uiBfW2HsIRXls3fKcsu_Me2M_3pYJQdGniUxbkZgjgEwQwUXJbm_jlNR5tr-B-8dDRvW9rT8CJvyxWs',
        name: 'Void Optimizer',
        desc: 'Ferramenta de melhoria de sistema de baixo nível para reduzir latência e maximizar o hardware.',
        platforms: [{ icon: 'devices', text: 'Multi' }],
        status: { color: '#2dd4a0', text: 'Operacional' },
        freeLabel: 'Free Link',
        paidPrice: '€14,99', paidLabel: 'Mensal',
        href: 'Pages/product.html', delay: 100
      },
    ]);
  }

  // ── CATALOGUE ──────────────────────────────────────────
  if (page === 'catalogue') {
    Header.init('#void-header', {
      navLinks: NAV_LINKS_PUBLIC,
      showSearch: false, // Page has its own search
      loginHref: '../Pages/login.html',
      activePage: 'Produtos',
    });

    Footer.init('#void-footer', {
      links: FOOTER_LINKS,
      socialLinks: FOOTER_SOCIAL,
    });
  }

  // ── PRODUCT ────────────────────────────────────────────
  if (page === 'product') {

    Header.init('#void-header', {
      navLinks: NAV_LINKS_PUBLIC,
      showSearch: false,
      showCart: false,
      loginHref: '../Pages/login.html',
      activePage: 'Produtos',
    });

    Footer.init('#void-footer', {
      links: FOOTER_LINKS,
    });

    // License selector logic
    const form = document.getElementById('license-form');
    if (form) {
      const options = form.querySelectorAll('.license-option');
      options.forEach(opt => {
        const input = opt.querySelector('input[name="license"]');
        opt.addEventListener('click', () => {
          options.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          if (input) input.checked = true;
        });
        if (input?.checked) opt.classList.add('selected');
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const selected = form.querySelector('input[name="license"]:checked');
        const licenseValue = selected?.value || '30days';
        const licenseName = selected?.closest('.license-option')?.querySelector('.license-option__title span')?.textContent || 'Acesso 30 Dias';
        const price = selected?.closest('.license-option')?.dataset?.price || '€24,99';
        
        // Open Checkout Modal
        if (typeof Checkout !== 'undefined') {
          Checkout.open({
            productName: 'Cyber-Link Pro',
            licenseValue,
            licenseName,
            price
          });
        }
      });
    }
  }

  // ── SUPPORT ────────────────────────────────────────────
  if (page === 'support') {
    Header.init('#void-header', {
      navLinks: NAV_LINKS_PUBLIC,
      showSearch: false,
      loginHref: '../Pages/login.html',
      activePage: 'Suporte',
    });

    Footer.init('#void-footer', {
      links: FOOTER_LINKS,
      socialLinks: FOOTER_SOCIAL,
    });
  }

  // ── ABOUT ─────────────────────────────────────────────
  if (page === 'about') {
    Header.init('#void-header', {
      navLinks: NAV_LINKS_PUBLIC,
      showSearch: false,
      loginHref: '../Pages/login.html',
      activePage: 'Sobre',
    });

    Footer.init('#void-footer', {
      links: FOOTER_LINKS,
      socialLinks: FOOTER_SOCIAL,
    });
  }

  // ── DASHBOARD ──────────────────────────────────────────
  if (page === 'dashboard') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Portal v2.0' },
      navItems: [
        { label: 'Dashboard',    icon: 'dashboard',     href: userPagesPrefix + 'user_dashboard.html',  active: true },
        { label: 'O Teu Perfil', icon: 'person',        href: userPagesPrefix + 'user_profile.html' },
      ],
      storageUsed: 65,
      storageLabel: '6.5 GB de 10 GB usados',
      upgradeCta: 'EVOLUIR PARA PRO',
      upgradeHref: '#',
    });

    UserAppCard.renderAll('#apps-grid', [
      {
        id: 'void-executor',
        name: 'Void Executor Pro',
        icon: 'terminal',
        status: 'Ativa',
        key: 'VOID-82F1-9921-X01A',
        expiryDays: 12,
        downloadUrl: '#',
        canResetHwid: true,
        hwidStatus: 'Vinculado',
      },
      {
        id: 'void-sentinel',
        name: 'Void Sentinel V3',
        icon: 'security',
        status: 'Pendente',
        key: 'SENT-3F5A-0021-Z992',
        expiryDays: 30,
        downloadUrl: '#',
        canResetHwid: false,
        hwidStatus: 'Livre',
      },
      {
        id: 'void-optimizer',
        name: 'Void Optimizer',
        icon: 'bolt',
        status: 'Expirada',
        key: 'OPT-1D4E-8821-M110',
        expiryDays: 0,
        downloadUrl: '#',
        canResetHwid: true,
        hwidStatus: 'Vinculado',
      }
    ]);

    // Handle App Card Actions
    const appsGrid = document.getElementById('apps-grid');
    if (appsGrid) {
      appsGrid.addEventListener('click', (e) => {
        // Copy Key
        const btnCopy = e.target.closest('.btn-copy-key');
        if (btnCopy) {
          const key = btnCopy.dataset.key;
          navigator.clipboard.writeText(key).then(() => {
            const originalIcon = btnCopy.innerHTML;
            btnCopy.innerHTML = '<span class="material-symbols-outlined">done</span>';
            Toast.show('Chave copiada para a área de transferência!', 'success');
            setTimeout(() => btnCopy.innerHTML = originalIcon, 2000);
          });
        }

        // Reset HWID
        if (e.target.closest('.btn-reset-hwid')) {
          Modal.open('reset-hwid-modal');
        }
      });
    }

    // Modal Definitions
    Modal.create('redeem-key-modal', {
      title: 'Resgatar Nova Chave',
      confirmLabel: 'Ativar Agora',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div class="flex flex-col gap-4">
          <p style="font-size: var(--text-sm); color: var(--color-text-muted);">
            Insere a tua chave de 16 dígitos para adicionar tempo de acesso ao teu produto.
          </p>
          <div class="input-group">
            <span class="material-symbols-outlined text-dim">vpn_key</span>
            <input type="text" class="input" placeholder="XXXX-XXXX-XXXX-XXXX" id="redeem-key-input" style="letter-spacing: 0.1em; font-family: var(--font-mono);">
          </div>
        </div>
      `
    });

    Modal.create('reset-hwid-modal', {
      title: 'Reset de Hardware ID',
      confirmLabel: 'Confirmar Reset',
      cancelLabel: 'Voltar',
      bodyHtml: `
        <div class="flex flex-col gap-4">
          <div style="display:flex; align-items:center; gap:var(--space-4); background:rgba(245,158,84,0.08); border:1px solid rgba(245,158,84,0.2); padding:var(--space-4); border-radius:var(--radius-sm);">
            <span class="material-symbols-outlined text-warning">warning</span>
            <p style="color:var(--color-warning); font-size:var(--text-sm); font-weight:600;">
              Estás prestes a desvincular o dispositivo atual desta licença.
            </p>
          </div>
          <p style="font-size: var(--text-sm); color: var(--color-text-muted); line-height:1.6;">
            Esta ação permite que utilizes a licença num computador ou telemóvel diferente. 
            <strong>Atenção:</strong> Tens um limite de 2 resets a cada 7 dias.
          </p>
          <div class="flex items-center justify-between text-xs font-bold text-dim uppercase tracking-wider mt-2">
            <span>Resets Disponíveis</span>
            <span class="text-primary">1 / 2</span>
          </div>
        </div>
      `
    });

    const btnRedeem = document.getElementById('btn-redeem-key');
    if (btnRedeem) {
      btnRedeem.addEventListener('click', () => Modal.open('redeem-key-modal'));
    }
  }

  // ── USER PROFILE ─────────────────────────────────────
  if (page === 'user-profile') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Portal v2.0' },
      navItems: [
        { label: 'Dashboard',    icon: 'dashboard',     href: userPagesPrefix + 'user_dashboard.html' },
        { label: 'O Teu Perfil', icon: 'person',        href: userPagesPrefix + 'user_profile.html',  active: true },
      ],
      storageUsed: 65,
      storageLabel: '6.5 GB de 10 GB usados',
    });

    DataTable.init('#payments-table-container', {
      tableId: 'user-payments-table',
      tableLabel: 'Registo de pagamentos e faturas',
      columns: [
        { key: 'date',    label: 'Data', alwaysVisible: true },
        { key: 'product', label: 'Produto' },
        { key: 'amount',  label: 'Valor', align: 'right' },
        { key: 'status',  label: 'Estado', align: 'center' },
      ],
      rows: [
        { date: '18 Mar 2026', product: 'Void Optimizer', amount: '€14,99', status: 'Sucesso' },
        { date: '15 Mar 2026', product: 'Void Sentinel', amount: '€29,99', status: 'Sucesso' },
        { date: '02 Mar 2026', product: 'Cloud Storage',  amount: '€19,49', status: 'Pendente' },
      ]
    });

    const btnSave = document.getElementById('btn-save-profile');
    if (btnSave) {
      btnSave.addEventListener('click', () => {
        btnSave.disabled = true;
        const originalText = btnSave.innerHTML;
        btnSave.innerHTML = '<span class="material-symbols-outlined spinning" style="font-size:1.1rem;">sync</span> A guardar...';
        setTimeout(() => {
          btnSave.disabled = false;
          btnSave.innerHTML = originalText;
          Toast.show('Perfil atualizado com sucesso!', 'success');
        }, 1200);
      });
    }

    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', () => {
        if(confirm('Tens a certeza que desejas sair?')) {
          window.location.href = '../login.html';
        }
      });
    }
  }

  // ── ADMIN (Unified Single-Page Dashboard) ──────────────
  if (page === 'admin') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Dashboard', icon: 'dashboard', href: adminPagesPrefix + 'admin.html', active: true },
        { label: 'Sair',      icon: 'logout',    href: adminPagesPrefix + 'login.html' },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar…',
      drawerLinks: [
        { label: 'Dashboard', icon: 'dashboard', href: adminPagesPrefix + 'admin.html', active: true },
        { label: 'Sair',      icon: 'logout',    href: adminPagesPrefix + 'login.html' },
      ]
    });
  }

  // ── ADMIN USERS ──────────────────────────────────────────
  if (page === 'admin-users') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Visão Geral', icon: 'dashboard', href: adminPagesPrefix + 'admin.html' },
        { label: 'Utilizadores', icon: 'group',     href: adminPagesPrefix + 'users.html', active: true },
        { label: 'Licenças',   icon: 'vpn_key',     href: adminPagesPrefix + 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',    href: adminPagesPrefix + 'payments.html' },
        { label: 'Segurança',   icon: 'shield',      href: adminPagesPrefix + 'security.html' },
        { label: 'Definições',   icon: 'settings',    href: adminPagesPrefix + 'settings.html' },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar utilizadores…',
      drawerLinks: [
        { label: 'Visão Geral',  icon: 'dashboard',  href: adminPagesPrefix + 'admin.html' },
        { label: 'Utilizadores', icon: 'group',      href: adminPagesPrefix + 'users.html', active: true },
        { label: 'Licenças',     icon: 'vpn_key',    href: adminPagesPrefix + 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',   href: adminPagesPrefix + 'payments.html' },
        { label: 'Segurança',   icon: 'shield',     href: adminPagesPrefix + 'security.html' },
        { label: 'Definições',   icon: 'settings',   href: adminPagesPrefix + 'settings.html' },
      ]
    });

    KpiCard.renderAll('#kpi-strip', [
      { label: 'Utilizadores Ativos', value: '11.204', accent: 'success' },
      { label: 'Registos Hoje',       value: '+82',    accent: 'primary' },
      { label: 'Banidos (Total)',     value: '452',    accent: 'danger' },
      { label: 'Churn Rate',          value: '1.2%',   accent: 'warning' },
    ]);

    DataTable.init('#users-table-container', {
      tableId: 'admin-full-users-table',
      tableLabel: 'Tabela de gestão de utilizadores',
      columns: [
        { key: 'name',    label: 'Nome/Email', alwaysVisible: true },
        { key: 'hwid',    label: 'ID Hardware (HWID)', mobileDefault: true },
        { key: 'keys',    label: 'Chaves', align: 'center' },
        { key: 'status',  label: 'Estado', align: 'center' },
        { key: 'actions', label: 'Ações',  align: 'right' },
      ],
      rows: [
        { initials: 'AR', name: 'Alex Rivera', email: 'alex@void.io', hwid: '0x7a8b9c2d1e4f...', keys: 12, status: 'Ativo', banModal: 'ban-confirm' },
        { initials: 'SC', name: 'Sarah Chen', email: 'sarah@void.io', hwid: '0x3f5a1b9e2c8d...', keys: 4, status: 'Ativo', banModal: 'ban-confirm' },
        { initials: 'MK', name: 'Marcus King', email: 'marcus@void.io', hwid: '0x1d4e7f9a2b5c...', keys: 8, status: 'Ativo', banModal: 'ban-confirm' },
        { initials: 'EL', name: 'Elena L.', email: 'elena@void.io', hwid: '0x9c2d5f8a1b4e...', keys: 2, status: 'Pendente', banModal: 'ban-confirm' },
        { initials: 'JD', name: 'John Doe', email: 'john@void.io', hwid: '0x2b5c1d4e7f9a...', keys: 1, status: 'Banido', banModal: 'ban-confirm' },
      ],
      pagination: {
        showing: '1–5', total: '1.248', unit: 'utilizadores',
        pages: [1, 2, 3, 4, 5], current: 1
      }
    });

    AdminLegend.init('#admin-legend', [
      { icon: 'key',        label: 'Gerir Chaves',     color: 'primary' },
      { icon: 'lock_reset', label: 'Repor Password',   color: 'primary' },
      { icon: 'block',      label: 'Banir Utilizador', color: 'danger' },
    ]);

    // Admin Modals
    Modal.create('add-user', {
      title: 'Adicionar Utilizador',
      confirmLabel: 'Criar Conta',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div class="flex flex-col gap-4">
          <div class="input-group">
            <span class="material-symbols-outlined text-dim">person</span>
            <input type="text" class="input" placeholder="Nome Completo" id="add-user-name" required>
          </div>
          <div class="input-group">
            <span class="material-symbols-outlined text-dim">mail</span>
            <input type="email" class="input" placeholder="Endereço de Email" id="add-user-email" required>
          </div>
          <div class="input-group">
            <span class="material-symbols-outlined text-dim">badge</span>
            <select class="filter-select" id="add-user-role" style="width: 100%; padding-left: 2.4rem;">
              <option value="user">Utilizador Comum</option>
              <option value="reseller">Revendedor</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>
      `,
      onConfirm: () => {
        const name = document.getElementById('add-user-name')?.value;
        if (name) alert(`Utilizador ${name} adicionado com sucesso.`);
      }
    });

    Modal.create('ban-confirm', {
      title: 'Aviso do Sistema',
      confirmLabel: 'Confirmar Ban',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div style="display:flex; align-items:center; gap:var(--space-4); background:rgba(255,51,102,0.08); border:1px solid rgba(255,51,102,0.2); padding:var(--space-4); border-radius:var(--radius-sm); margin-bottom:var(--space-6);">
          <span class="material-symbols-outlined text-danger">warning</span>
          <p style="color:var(--color-danger); font-size:var(--text-sm); font-weight:600;">
            Tem a certeza que pretende banir este utilizador?
          </p>
        </div>
        <div class="input-group">
          <span class="material-symbols-outlined text-dim">edit_note</span>
          <input type="text" class="input" placeholder="Motivo do Ban (Ex: Partilha de conta)" id="ban-reason">
        </div>
      `
    });
  }

  // ── ADMIN LICENSES ──────────────────────────────────────────
  if (page === 'admin-licenses') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Visão Geral', icon: 'dashboard', href: adminPagesPrefix + 'admin.html' },
        { label: 'Utilizadores', icon: 'group',     href: adminPagesPrefix + 'users.html' },
        { label: 'Licenças',   icon: 'vpn_key',     href: adminPagesPrefix + 'licenses.html', active: true },
        { label: 'Pagamentos',   icon: 'payments',    href: adminPagesPrefix + 'payments.html' },
        { label: 'Segurança',   icon: 'shield',      href: adminPagesPrefix + 'security.html' },
        { label: 'Definições',   icon: 'settings',    href: adminPagesPrefix + 'settings.html' },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar licenças por chave ou HWID…',
      drawerLinks: [
        { label: 'Visão Geral',  icon: 'dashboard',  href: adminPagesPrefix + 'admin.html' },
        { label: 'Utilizadores', icon: 'group',      href: adminPagesPrefix + 'users.html' },
        { label: 'Licenças',     icon: 'vpn_key',    href: adminPagesPrefix + 'licenses.html', active: true },
        { label: 'Pagamentos',   icon: 'payments',   href: adminPagesPrefix + 'payments.html' },
        { label: 'Segurança',   icon: 'shield',     href: adminPagesPrefix + 'security.html' },
        { label: 'Definições',   icon: 'settings',   href: adminPagesPrefix + 'settings.html' },
      ]
    });

    KpiCard.renderAll('#kpi-strip', [
      { label: 'Total Faturado (24h)', value: '€2.140', accent: 'success' },
      { label: 'Chaves Ativas',        value: '1.104',   accent: 'primary' },
      { label: 'Vendas Hoje',          value: '42',      accent: 'primary' },
      { label: 'Expira Brevemente',    value: '12',      accent: 'warning' },
    ]);

    DataTable.init('#licenses-table-container', {
      tableId: 'admin-licenses-table',
      tableLabel: 'Tabela de licenças e subscrições',
      columns: [
        { key: 'key',      label: 'Chave de Produto', alwaysVisible: true },
        { key: 'product',  label: 'Produto', align: 'center' },
        { key: 'owner',    label: 'Dono/HWID', mobileDefault: true },
        { key: 'expiry',   label: 'Expira em', align: 'center' },
        { key: 'status',   label: 'Estado', align: 'center' },
        { key: 'actions',  label: 'Ações',  align: 'right' },
      ],
      rows: [
        { key: 'VOID-782X-P9Q1', product: 'Apex Pro', owner: 'alex@void.io', expiry: '24 Dias', status: 'Ativo' },
        { key: 'VOID-112A-Z0X9', product: 'Valorant V2', owner: 'sarah@void.io', expiry: '2 Dias', status: 'Ativo' },
        { key: 'VOID-994M-L5B2', product: 'Apex Pro', owner: 'marcus@void.io', expiry: '12 Horas', status: 'Warning' },
        { key: 'VOID-443K-J1H0', product: 'CS2 Legacy', owner: '0x9c2d5f...', expiry: 'Expírado', status: 'Expírado' },
        { key: 'VOID-001P-R8T7', product: 'Apex Pro', owner: 'john@void.io', expiry: 'N/A', status: 'Revogado' },
      ],
      pagination: {
        showing: '1–5', total: '1.104', unit: 'licenças',
        pages: [1, 2, 3, 4, 5], current: 1
      }
    });

    AdminLegend.init('#admin-legend', [
      { icon: 'visibility', label: 'Ver Detalhes', color: 'primary' },
      { icon: 'wifi_protected_setup', label: 'Reset HWID', color: 'primary' },
      { icon: 'cancel',      label: 'Revogar Chave', color: 'danger' },
    ]);

    // Admin Modals
    Modal.create('generate-key', {
      title: 'Gerar Nova Chave',
      confirmLabel: 'Gerar Chave',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div class="flex flex-col gap-4">
          <div class="form-group">
            <label class="form-label">Produto</label>
            <div class="input-group">
              <span class="material-symbols-outlined text-dim">inventory_2</span>
              <select class="filter-select" id="key-product" style="width: 100%; padding-left: 2.4rem;">
                <option value="apex">Apex Pro</option>
                <option value="valorant">Valorant V2</option>
                <option value="cs2">CS2 Legacy</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Duração</label>
            <div class="input-group">
              <span class="material-symbols-outlined text-dim">schedule</span>
              <select class="filter-select" id="key-duration" style="width: 100%; padding-left: 2.4rem;">
                <option value="1">1 Dia</option>
                <option value="7">7 Dias</option>
                <option value="30">30 Dias</option>
                <option value="lifetime">Vitalício</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Quantidade</label>
            <div class="input-group">
              <span class="material-symbols-outlined text-dim">tag</span>
              <input type="number" class="input" value="1" min="1" max="100" id="key-count">
            </div>
          </div>
        </div>
      `,
      onConfirm: () => {
        alert('Chave(s) gerada(s) com sucesso.');
      }
    });

    Modal.create('ban-confirm', {
      title: 'Aviso do Sistema',
      confirmLabel: 'Confirmar Ban',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div style="display:flex; align-items:center; gap:var(--space-4); background:rgba(255,51,102,0.08); border:1px solid rgba(255,51,102,0.2); padding:var(--space-4); border-radius:var(--radius-sm); margin-bottom:var(--space-6);">
          <span class="material-symbols-outlined text-danger">warning</span>
          <p style="color:var(--color-danger); font-size:var(--text-sm); font-weight:600;">
            Tem a certeza que pretende revogar este acesso?
          </p>
        </div>
        <div class="input-group">
          <span class="material-symbols-outlined text-dim">edit_note</span>
          <input type="text" class="input" placeholder="Motivo (Ex: Chargeback / Reembolso)" id="revoke-reason">
        </div>
      `
    });
  }

  // ── ADMIN PAYMENTS ──────────────────────────────────────────
  if (page === 'admin-payments') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Visão Geral', icon: 'dashboard', href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',     href: 'users.html' },
        { label: 'Licenças',   icon: 'vpn_key',     href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',    href: 'payments.html', active: true },
        { label: 'Segurança',   icon: 'shield',      href: 'security.html' },
        { label: 'Definições',   icon: 'settings',    href: 'settings.html' },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar transações por ID ou Email…',
      drawerLinks: [
        { label: 'Visão Geral',  icon: 'dashboard',  href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',      href: 'users.html' },
        { label: 'Licenças',     icon: 'vpn_key',    href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',   href: 'payments.html', active: true },
        { label: 'Segurança',   icon: 'shield',     href: 'security.html' },
        { label: 'Definições',   icon: 'settings',   href: 'settings.html' },
      ]
    });

    KpiCard.renderAll('#kpi-strip', [
      { label: 'Receita (Hoje)',      value: '€342',   accent: 'success' },
      { label: 'Pendente (Payout)',   value: '€1.104', accent: 'warning' },
      { label: 'Transações (Hoje)',    value: '18',     accent: 'primary' },
      { label: 'Taxa Reembolso',     value: '0.4%',   accent: 'danger' },
    ]);

    DataTable.init('#payments-table-container', {
      tableId: 'admin-payments-table',
      tableLabel: 'Histórico de transações e faturação',
      columns: [
        { key: 'tid',      label: 'ID Transação', alwaysVisible: true },
        { key: 'user',     label: 'Utilizador', mobileDefault: true },
        { key: 'amount',   label: 'Valor', align: 'center' },
        { key: 'method',   label: 'Método', align: 'center' },
        { key: 'date',     label: 'Data', align: 'center' },
        { key: 'status',   label: 'Estado', align: 'center' },
        { key: 'actions',  label: 'Ações',  align: 'right' },
      ],
      rows: [
        { tid: '#TR-88219', user: 'alex@void.io', amount: '€15.00', method: 'PayPal', date: 'Hoje, 14:20', status: 'Completed' },
        { tid: '#TR-88218', user: 'sarah@void.io', amount: '€45.00', method: 'Crypto', date: 'Hoje, 12:05', status: 'Completed' },
        { tid: '#TR-88217', user: 'marcus@void.io', amount: '€15.00', method: 'PayPal', date: 'Ontem', status: 'Pending' },
        { tid: '#TR-88216', user: 'john@void.io', amount: '€120.00', method: 'Stripe', date: '18 Mar', status: 'Refunded' },
        { tid: '#TR-88215', user: 'elena@void.io', amount: '€15.00', method: 'Crypto', date: '17 Mar', status: 'Completed' },
      ],
      pagination: {
        showing: '1–5', total: '154', unit: 'transações',
        pages: [1, 2, 3, 4, 5], current: 1
      }
    });

    AdminLegend.init('#admin-legend', [
      { icon: 'receipt',    label: 'Ver Recibo',     color: 'primary' },
      { icon: 'autorenew',  label: 'Reembolsar',     color: 'warning' },
      { icon: 'description', label: 'Exportar PDF',   color: 'primary' },
    ]);

    // Admin Modals
    Modal.create('export-report', {
      title: 'Exportar Relatório',
      confirmLabel: 'Exportar PDF',
      cancelLabel: 'Cancelar',
      bodyHtml: `
        <div class="flex flex-col gap-4">
          <div class="form-group">
            <label class="form-label">Período</label>
            <select class="filter-select" style="width:100%;">
              <option value="today">Hoje</option>
              <option value="week">Últimos 7 dias</option>
              <option value="month">Este Mês</option>
              <option value="custom">Personalizado</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Formato</label>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm flex-1">PDF</button>
              <button class="btn btn-secondary btn-sm flex-1">CSV (Excel)</button>
            </div>
          </div>
        </div>
      `
    });
  }

  // ── ADMIN SECURITY ──────────────────────────────────────────
  if (page === 'admin-security') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Visão Geral', icon: 'dashboard', href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',     href: 'users.html' },
        { label: 'Licenças',   icon: 'vpn_key',     href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',    href: 'payments.html' },
        { label: 'Segurança',   icon: 'shield',      href: 'security.html', active: true },
        { label: 'Definições',   icon: 'settings',    href: 'settings.html' },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar logs por User ID ou IP…',
      drawerLinks: [
        { label: 'Visão Geral',  icon: 'dashboard',  href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',      href: 'users.html' },
        { label: 'Licenças',     icon: 'vpn_key',    href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',   href: 'payments.html' },
        { label: 'Segurança',   icon: 'shield',     href: 'security.html', active: true },
        { label: 'Definições',   icon: 'settings',   href: 'settings.html' },
      ]
    });

    KpiCard.renderAll('#kpi-strip', [
      { label: 'Tentativas Invasão',  value: '0',     accent: 'success' },
      { label: 'Bans Ativos',        value: '452',   accent: 'danger' },
      { label: 'Logins Falhados',    value: '24',    accent: 'warning' },
      { label: 'Integridade',        value: '100%',  accent: 'success' },
    ]);

    DataTable.init('#audit-table-container', {
      tableId: 'admin-audit-logs',
      tableLabel: 'Logs de Auditoria e Atividade do Sistema',
      columns: [
        { key: 'event',    label: 'Evento', alwaysVisible: true },
        { key: 'user',     label: 'Utilizador', mobileDefault: true },
        { key: 'severity', label: 'Severidade', align: 'center' },
        { key: 'ip',       label: 'Endereço IP', align: 'center' },
        { key: 'date',     label: 'Data/Hora', align: 'right' },
      ],
      rows: [
        { event: 'Login Falhado', user: 'desconhecido', severity: 'Warning', ip: '182.12.90.1', date: 'Hoje, 11:20' },
        { event: 'User Banned', user: 'admin', severity: 'Critical', ip: 'internal', date: 'Hoje, 10:45' },
        { event: 'Password Reset', user: 'sarah@void.io', severity: 'Info', ip: '82.10.4.12', date: 'Hoje, 09:12' },
        { event: 'HWID Reset', user: 'alex@void.io', severity: 'Info', ip: '45.1.99.30', date: 'Ontem' },
        { event: 'Licença Revogada', user: 'system', severity: 'Critical', ip: 'internal', date: '18 Mar' },
      ],
      pagination: {
        showing: '1–5', total: '12.480', unit: 'logs',
        pages: [1, 2, 3, 4, 5], current: 1
      }
    });

    AdminLegend.init('#admin-legend', [
      { icon: 'info',       label: 'Informação', color: 'primary' },
      { icon: 'warning',    label: 'Aviso',      color: 'warning' },
      { icon: 'error',      label: 'Crítico',    color: 'danger' },
    ]);

    // Admin Modals
    Modal.create('clear-logs', {
      title: 'Limpar Auditoria',
      confirmLabel: 'Limpar Tudo',
      confirmVariant: 'danger',
      cancelLabel: 'Manter Registos',
      bodyHtml: `
        <div style="display:flex; align-items:center; gap:var(--space-4); background:rgba(255,51,102,0.08); border:1px solid rgba(255,51,102,0.2); padding:var(--space-4); border-radius:var(--radius-sm); margin-bottom:var(--space-6);">
          <span class="material-symbols-outlined text-danger">delete_forever</span>
          <p style="color:var(--color-danger); font-size:var(--text-sm); font-weight:600;">
            Aviso: Esta ação irá apagar todos os logs de auditoria permanentemente.
          </p>
        </div>
        <p class="text-sm text-dim">Introduza a sua password de administrador para confirmar:</p>
        <input type="password" class="input mt-4" placeholder="••••••••">
      `
    });
  }

  // ── ADMIN SETTINGS ──────────────────────────────────────────
  if (page === 'admin-settings') {

    Sidebar.init('#void-sidebar', {
      brand: { name: 'VOID', sub: 'Painel Admin' },
      navItems: [
        { label: 'Visão Geral', icon: 'dashboard', href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',     href: 'users.html' },
        { label: 'Licenças',   icon: 'vpn_key',     href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',    href: 'payments.html' },
        { label: 'Segurança',   icon: 'shield',      href: 'security.html' },
        { label: 'Definições',   icon: 'settings',    href: 'settings.html', active: true },
      ],
      storageUsed: null,
      upgradeCta: null,
    });

    AdminTopBar.init('#void-admin-topbar', {
      searchPlaceholder: 'Pesquisar definições…',
      drawerLinks: [
        { label: 'Visão Geral',  icon: 'dashboard',  href: 'admin.html' },
        { label: 'Utilizadores', icon: 'group',      href: 'users.html' },
        { label: 'Licenças',     icon: 'vpn_key',    href: 'licenses.html' },
        { label: 'Pagamentos',   icon: 'payments',   href: 'payments.html' },
        { label: 'Segurança',   icon: 'shield',     href: 'security.html' },
        { label: 'Definições',   icon: 'settings',   href: 'settings.html', active: true },
      ]
    });

    const saveBtn = document.getElementById('save-settings');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        Toast.show('Definições guardadas com sucesso!', 'success');
      });
    }
  }

  // ── Global: wire modal triggers ──────────────────────
  Modal.initTriggers();

});
