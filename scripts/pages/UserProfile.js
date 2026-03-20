document.addEventListener('DOMContentLoaded', () => {

  /* Sidebar */
  if (typeof Sidebar !== 'undefined') {
    Sidebar.init('#void-sidebar', {
      brand:    { name: 'VOID', sub: 'Portal v2.0' },
      navItems: [
        { label: 'Dashboard', icon: 'dashboard',    href: 'user_dashboard.html' },
        { label: 'Perfil',    icon: 'person',       href: 'user_profile.html', active: true },
        { label: 'Catálogo',  icon: 'storefront',   href: '../../Pages/catalogue.html' },
        { label: 'Suporte',   icon: 'help_outline', href: '#' },
      ],
    });
  }

  /* Password strength meter */
  const pwdNew      = document.getElementById('input-pwd-new');
  const strengthBar = document.getElementById('pwd-strength-fill');
  const strengthLbl = document.getElementById('pwd-strength-label');

  function getStrength(pwd) {
    let score = 0;
    if (pwd.length >= 8)  score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  }

  const labelMap  = ['', 'Muito Fraca', 'Fraca', 'Razoável', 'Forte', 'Muito Forte'];
  const colorMap  = ['', '#f87171',     '#f59e54', '#fbbf24', '#2dd4a0', '#00e5ff'];

  pwdNew?.addEventListener('input', () => {
    const s = getStrength(pwdNew.value);
    const pct = pwdNew.value.length ? (s / 5) * 100 : 0;
    strengthBar.style.width     = pct + '%';
    strengthBar.style.background = colorMap[s] || 'transparent';
    strengthLbl.textContent     = pwdNew.value.length ? labelMap[s] || '' : 'Introduz a nova password';
    strengthLbl.style.color     = colorMap[s] || 'var(--color-text-dim)';
  });

  /* Toggle password visibility */
  const btnToggle = document.getElementById('btn-toggle-pwd');
  const eyeIcon   = document.getElementById('pwd-eye-icon');
  btnToggle?.addEventListener('click', () => {
    const isText = pwdNew?.type === 'text';
    if (pwdNew) pwdNew.type = isText ? 'password' : 'text';
    if (eyeIcon) eyeIcon.textContent = isText ? 'visibility_off' : 'visibility';
  });

  /* Save profile */
  document.getElementById('btn-save-profile')?.addEventListener('click', () => {
    const name = document.getElementById('input-username')?.value?.trim();
    if (name) {
      document.getElementById('profile-display-name').textContent = name;
      document.getElementById('topbar-username') && (document.getElementById('topbar-username').textContent = name);
    }
    if (typeof Toast !== 'undefined') Toast.show('Perfil actualizado!', 'success');
  });

  /* Change password */
  document.getElementById('btn-change-password')?.addEventListener('click', () => {
    const cur  = document.getElementById('input-pwd-current')?.value;
    const nw   = document.getElementById('input-pwd-new')?.value;
    const conf = document.getElementById('input-pwd-confirm')?.value;

    if (!cur || !nw || !conf) {
      if (typeof Toast !== 'undefined') Toast.show('Preenche todos os campos.', 'warning');
      return;
    }
    if (nw !== conf) {
      if (typeof Toast !== 'undefined') Toast.show('As passwords não coincidem.', 'danger');
      return;
    }
    if (nw.length < 8) {
      if (typeof Toast !== 'undefined') Toast.show('A password deve ter pelo menos 8 caracteres.', 'danger');
      return;
    }
    // Replace with real API call
    if (typeof Toast !== 'undefined') Toast.show('Password actualizada com sucesso!', 'success');
    document.getElementById('input-pwd-current').value = '';
    document.getElementById('input-pwd-new').value     = '';
    document.getElementById('input-pwd-confirm').value = '';
    strengthBar.style.width = '0%';
    strengthLbl.textContent  = 'Introduz a nova password';
  });

  /* Logout */
  document.getElementById('btn-logout')?.addEventListener('click', () => {
    if (typeof Modal !== 'undefined') {
      Modal.show({
        title: 'Terminar Sessão',
        bodyHtml: `<p class="text-muted" style="line-height:1.6;">
          Tens a certeza que queres sair da tua conta?
        </p>`,
        confirmLabel: 'Sim, Sair',
        confirmClass: 'btn-danger',
        onConfirm: () => {
          window.location.href = '../../index.html';
        },
      });
    } else {
      if (confirm('Terminar sessão?')) window.location.href = '../../index.html';
    }
  });

  /* Terminate all sessions */
  document.getElementById('btn-logout-all')?.addEventListener('click', () => {
    if (typeof Modal !== 'undefined') {
      Modal.show({
        title: 'Terminar Todas as Sessões',
        bodyHtml: `<p class="text-muted" style="line-height:1.6;">
          Todos os dispositivos serão desconectados, incluindo o actual.
          Terás de iniciar sessão novamente.
        </p>`,
        confirmLabel: 'Confirmar',
        confirmClass: 'btn-danger',
        onConfirm: () => {
          if (typeof Toast !== 'undefined') Toast.show('Todas as sessões encerradas.', 'success');
          setTimeout(() => window.location.href = '../../index.html', 1500);
        },
      });
    }
  });

});
