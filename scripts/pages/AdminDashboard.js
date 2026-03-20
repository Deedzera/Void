// ── TAB SWITCHING ────────────────────────────────────────
window.switchTab = function(tabId) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  const panel = document.getElementById(tabId);
  if (panel) panel.classList.add('active');
  const tabBtn = document.querySelector(`[data-tab="${tabId}"]`);
  if (tabBtn) tabBtn.classList.add('active');
};

// ── CHART ────────────────────────────────────────────────
(function buildChart() {
  const data = [42, 55, 38, 70, 62, 85, 75];
  const max  = Math.max(...data);
  const c    = document.getElementById('main-chart');
  if (!c) return;
  c.innerHTML = data.map(v => `
    <div class="chart-bar" style="height:${(v/max*100)}%;background:linear-gradient(180deg,rgba(99,102,241,0.6),rgba(99,102,241,0.2));" title="${v} eventos"></div>
  `).join('');
})();

// ── LICENSES DATA ────────────────────────────────────────
const LICENSES = [
  { key:'VOID-782X-P9Q1', email:'alex@void.io',   hwid:'0x7a8b9c2d1e4f', expiry:'24 dias',  status:'active'  },
  { key:'VOID-112A-Z0X9', email:'sarah@void.io',  hwid:'0x3f5a1b9e2c8d', expiry:'2 dias',   status:'active'  },
  { key:'VOID-994M-L5B2', email:'marcus@void.io', hwid:'0x1d4e7f9a2b5c', expiry:'12h',      status:'warning' },
  { key:'VOID-443K-J1H0', email:'elena@void.io',  hwid:'0x9c2d5f8a1b4e', expiry:'Expirado', status:'expired' },
  { key:'VOID-001P-R8T7', email:'john@void.io',   hwid:'0x2b5c1d4e7f9a', expiry:'N/A',      status:'banned'  },
  { key:'VOID-229B-K3M1', email:'rita@void.io',   hwid:'0x5e9f1a2b3c4d', expiry:'60 dias',  status:'active'  },
];

const licensesColumnsConfig = [
  { 
    label: 'Chave', 
    key: 'key', 
    alwaysVisible: true,
    render: (val) => `<span class="key-mono">${val}</span>`
  },
  { label: 'Email / Dono', key: 'email', alwaysVisible: true },
  { 
    label: 'HWID', 
    key: 'hwid', 
    render: (val) => `<code style="font-size:.72rem;color:var(--color-text-dim);">${val}</code>`
  },
  { label: 'Expira em', key: 'expiry' },
  { 
    label: 'Estado', 
    key: 'status', 
    render: (val) => {
      const labelMap = { active: 'Ativo', expired: 'Expirado', banned: 'Banido', warning: 'Expira Em Breve' };
      const labelString = labelMap[val] || val;
      return `<span class="badge-status ${val}">${labelString}</span>`;
    }
  },
  { 
    label: 'Ações', 
    key: 'actions', 
    align: 'right', 
    alwaysVisible: true,
    render: (_, row) => `
      <div class="action-btns">
        <button class="btn btn-secondary btn-sm" title="Adicionar Tempo" onclick="openAddTime('${row.key}','${row.email}')">
          <span class="material-symbols-outlined" style="font-size:.9rem;">more_time</span>
        </button>
        <button class="btn btn-secondary btn-sm" title="Reset HWID" onclick="openResetHwid('${row.key}','${row.email}')">
          <span class="material-symbols-outlined" style="font-size:.9rem;">lock_reset</span>
        </button>
        <button class="btn btn-sm" style="background:rgba(255,51,102,.1);border:1px solid rgba(255,51,102,.2);color:var(--color-danger);" title="Banir / Revogar" onclick="openBan('${row.key}','${row.email}')">
          <span class="material-symbols-outlined" style="font-size:.9rem;">block</span>
        </button>
      </div>
    `
  }
];

function renderLicenses(list) {
  if (typeof DataTable !== 'undefined') {
    DataTable.init('#licenses-table-container', {
      tableId: 'licenses-table',
      tableLabel: 'Licenças Registadas',
      columns: licensesColumnsConfig,
      rows: list,
      pagination: {
        showing: list.length,
        total: list.length,
        pages: [1]
      }
    });
  }
}

window.filterLicenses = function() {
  const qStr = document.getElementById('lic-search');
  const q = qStr ? qStr.value.toLowerCase() : '';
  const sNode = document.getElementById('lic-status-filter');
  const s = sNode ? sNode.value : '';
  renderLicenses(LICENSES.filter(l =>
    (!q || l.key.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || l.hwid.toLowerCase().includes(q)) &&
    (!s || l.status === s)
  ));
};

// Render initial if loaded
document.addEventListener('DOMContentLoaded', () => {
  renderLicenses(LICENSES);
});

// ── LICENSE ACTIONS ──────────────────────────────────────
window.openActionModal = function(title, bodyHtml, onConfirm) {
  document.getElementById('modal-action-title').textContent = title;
  document.getElementById('modal-action-body').innerHTML = bodyHtml;
  document.getElementById('modal-action-confirm').onclick = onConfirm;
  document.getElementById('modal-action').style.display = 'flex';
};

window.closeActionModal = function() {
  document.getElementById('modal-action').style.display = 'none';
};

window.openAddTime = function(key, email) {
  window.openActionModal('Adicionar Tempo', `
    <p style="font-size:var(--text-sm);color:var(--color-text-dim);margin-bottom:var(--space-4);">
      Adicionar tempo à licença de <strong style="color:var(--color-text);">${email}</strong>
    </p>
    <div class="form-group">
      <label class="form-label">Chave</label>
      <code style="font-size:.8rem;color:var(--color-primary);">${key}</code>
    </div>
    <div class="form-group" style="margin-top:var(--space-4);">
      <label class="form-label">Dias a adicionar</label>
      <select class="filter-select w-full" id="add-time-days">
        <option value="1">+1 dia</option>
        <option value="7" selected>+7 dias</option>
        <option value="30">+30 dias</option>
        <option value="90">+90 dias</option>
      </select>
    </div>
  `, () => {
    const d = document.getElementById('add-time-days').value;
    window.closeActionModal();
    Toast.show(`+${d} dias adicionados a ${email}`, 'success');
  });
};

window.openResetHwid = function(key, email) {
  window.openActionModal('Reset de HWID', `
    <div style="background:rgba(245,158,84,0.08);border:1px solid rgba(245,158,84,0.2);border-radius:var(--radius-md);padding:var(--space-4);display:flex;gap:var(--space-3);align-items:flex-start;margin-bottom:var(--space-4);">
      <span class="material-symbols-outlined" style="color:var(--color-warning);">warning</span>
      <p style="font-size:var(--text-sm);color:var(--color-warning);">O hardware vinculado será desvinculado desta licença.</p>
    </div>
    <p style="font-size:var(--text-sm);color:var(--color-text-dim);">Utilizador: <strong style="color:var(--color-text);">${email}</strong></p>
    <p style="font-size:var(--text-sm);color:var(--color-text-dim);margin-top:4px;">Chave: <code style="color:var(--color-primary);">${key}</code></p>
  `, () => {
    window.closeActionModal();
    Toast.show(`HWID de ${email} resetado com sucesso`, 'success');
  });
};

window.openBan = function(key, email) {
  window.openActionModal('Banir / Revogar Acesso', `
    <div style="background:rgba(255,51,102,0.08);border:1px solid rgba(255,51,102,0.2);border-radius:var(--radius-md);padding:var(--space-4);display:flex;gap:var(--space-3);align-items:flex-start;margin-bottom:var(--space-4);">
      <span class="material-symbols-outlined" style="color:var(--color-danger);">warning</span>
      <p style="font-size:var(--text-sm);color:var(--color-danger);">Esta ação revoga o acesso imediatamente.</p>
    </div>
    <div class="input-group">
      <span class="material-symbols-outlined">edit_note</span>
      <input type="text" class="input" placeholder="Motivo do Ban (ex: Chargeback)" id="ban-reason">
    </div>
  `, () => {
    window.closeActionModal();
    Toast.show(`Acesso de ${email} revogado`, 'error');
  });
  
  const confirmBtn = document.getElementById('modal-action-confirm');
  if (confirmBtn) {
    confirmBtn.style.background = 'rgba(255,51,102,0.15)';
    confirmBtn.style.color      = 'var(--color-danger)';
    confirmBtn.style.border     = '1px solid rgba(255,51,102,0.3)';
  }
};

// ── KEY GENERATOR ────────────────────────────────────────
let generatedKeys = [];
window.generateKeys = function() {
  const qtyInput = document.getElementById('gen-qty');
  const qty     = Math.min(500, Math.max(1, parseInt(qtyInput ? qtyInput.value : 10)||1));
  const productSelect = document.getElementById('gen-product');
  const product = productSelect ? productSelect.value.toUpperCase().substring(0,4) : 'VOID';
  const durSelect = document.getElementById('gen-duration');
  const dur     = durSelect ? durSelect.value : '30';
  
  generatedKeys = [];
  for (let i = 0; i < qty; i++) {
    const seg = () => Math.random().toString(36).substring(2,6).toUpperCase();
    generatedKeys.push(`${product}-${seg()}-${seg()}-${seg()}`);
  }
  
  const box = document.getElementById('generated-keys-box');
  if (box) {
    box.textContent = generatedKeys.join('\\n');
    box.style.display = 'block';
  }
  const btnExport = document.getElementById('btn-export');
  if (btnExport) btnExport.style.display = 'inline-flex';
  
  const sum = document.getElementById('gen-summary');
  if (sum) {
    sum.style.display = 'flex';
    document.getElementById('gen-summary-text').textContent = `${qty} chave(s) gerada(s) para ${productSelect ? productSelect.options[productSelect.selectedIndex].text : 'Produto'} — ${dur === 'lifetime' ? 'Vitalício' : dur+' dias'}`;
  }
  Toast.show(`${qty} chave(s) gerada(s) com sucesso!`, 'success');
};

window.exportKeys = function() {
  if (!generatedKeys.length) return;
  const blob = new Blob([generatedKeys.join('\\n')], { type: 'text/plain' });
  const a    = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'void_keys.txt';
  a.click();
  URL.revokeObjectURL(a.href);
  Toast.show('Ficheiro void_keys.txt exportado!', 'success');
};

// ── PRODUCTS ──────────────────────────────────────────────
const PRODUCTS = [
  { name:'Void Executor Pro', version:'2.4.1', link:'https://cdn.void.gg/executor/latest.zip', shortlink:'https://void.gg/dl/exec' },
  { name:'Void Sentinel V3',  version:'3.0.0', link:'https://cdn.void.gg/sentinel/latest.zip', shortlink:'https://void.gg/dl/sent' },
  { name:'Void Optimizer',    version:'1.1.5', link:'https://cdn.void.gg/optimizer/latest.zip', shortlink:'https://void.gg/dl/opt'  },
];

function renderProducts() {
  const list = document.getElementById('products-list');
  if (!list) return;
  list.innerHTML = PRODUCTS.map((p, i) => `
    <div class="product-row" id="prod-${i}">
      <div>
        <div style="font-weight:700;font-size:var(--text-sm);">${p.name}</div>
        <div style="font-size:.72rem;color:var(--color-text-dim);margin-top:2px;">Versão atual: <input id="pv-${i}" value="${p.version}" style="background:transparent;border:none;border-bottom:1px solid rgba(255,255,255,0.15);color:var(--color-primary);font-family:var(--font-mono);font-size:.75rem;width:60px;text-align:center;"></div>
      </div>
      <div>
        <div style="font-size:.7rem;color:var(--color-text-dim);margin-bottom:4px;">Link direto (pago)</div>
        <input class="input" value="${p.link}" id="pl-${i}" style="font-size:.75rem;padding:6px 10px;">
        <div style="font-size:.7rem;color:var(--color-text-dim);margin-top:6px;margin-bottom:4px;">Link encurtado</div>
        <input class="input" value="${p.shortlink}" id="ps-${i}" style="font-size:.75rem;padding:6px 10px;">
      </div>
      <div>
        <div style="font-size:.7rem;color:var(--color-text-dim);margin-bottom:4px;">Status</div>
        <select class="filter-select w-full" id="pst-${i}" style="font-size:.75rem;">
          <option value="online" selected>🟢 Online</option>
          <option value="maintenance">🟡 Manutenção</option>
          <option value="offline">🔴 Offline</option>
        </select>
      </div>
      <div style="display:flex;flex-direction:column;gap:var(--space-2);">
        <button class="btn btn-primary btn-sm" onclick="saveProduct(${i})"><span class="material-symbols-outlined" style="font-size:.9rem;">save</span></button>
        <button class="btn btn-secondary btn-sm" onclick="deleteProduct(${i})"><span class="material-symbols-outlined" style="font-size:.9rem;">delete</span></button>
      </div>
    </div>
  `).join('');
}

window.saveProduct = function(i) {
  PRODUCTS[i].version   = document.getElementById(`pv-${i}`).value;
  PRODUCTS[i].link      = document.getElementById(`pl-${i}`).value;
  PRODUCTS[i].shortlink = document.getElementById(`ps-${i}`).value;
  Toast.show(`${PRODUCTS[i].name} atualizado!`, 'success');
};

window.deleteProduct = function(i) {
  if (!confirm(`Remover "${PRODUCTS[i].name}"?`)) return;
  PRODUCTS.splice(i, 1);
  renderProducts();
  Toast.show('Produto removido.', 'error');
};

window.addProductRow = function() {
  PRODUCTS.push({ name:'Novo Produto', version:'1.0.0', link:'', shortlink:'' });
  renderProducts();
  Toast.show('Novo produto adicionado. Configure e guarda.', 'info');
};

window.toggleMaintenance = function(cb) {
  const lbl = document.getElementById('maintenance-label');
  if (lbl) {
    lbl.textContent = cb.checked ? 'ATIVO — Logins bloqueados' : 'Desativado';
    lbl.style.color = cb.checked ? 'var(--color-warning)' : 'var(--color-text-dim)';
  }
  Toast.show(cb.checked ? '⚠️ Modo de manutenção ATIVADO' : 'Manutenção desativada', cb.checked ? 'warning' : 'success');
};

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
});

// ── LOGS ─────────────────────────────────────────────────
const LOGS = [
  { type:'danger',  icon:'gpp_bad',        msg:'Tentativa de bypass detectada', meta:'IP: 45.33.32.156 · Utilizador: john@void.io', time:'Há 2 min' },
  { type:'danger',  icon:'travel_explore',  msg:'Login impossível: Angola → Portugal em 8 min', meta:'Conta: sarah@void.io · Diff: 9.240 km', time:'Há 15 min' },
  { type:'warning', icon:'desktop_windows', msg:'Máquina Virtual detectada no hardware', meta:'HWID: 0x1d4e7f · marcus@void.io · VMware detected', time:'Há 22 min' },
  { type:'danger',  icon:'lock',            msg:'3 tentativas de login falhadas consecutivas', meta:'IP: 192.168.1.45 · alex@void.io', time:'Há 1h' },
  { type:'info',    icon:'vpn_key',         msg:'Nova chave ativada com sucesso', meta:'VOID-782X-P9Q1 · rita@void.io', time:'Há 1h' },
  { type:'warning', icon:'lock_reset',      msg:'Reset de HWID solicitado (2ª vez esta semana)', meta:'elena@void.io · Limite: 2/2', time:'Há 2h' },
  { type:'info',    icon:'login',           msg:'Login bem-sucedido', meta:'IP: 94.62.14.22 · rita@void.io · Portugal', time:'Há 3h' },
  { type:'success', icon:'payments',        msg:'Pagamento confirmado €29,99', meta:'TID: #TR-88219 · marcus@void.io · Stripe', time:'Há 4h' },
];

function renderLogs(list) {
  const c = document.getElementById('logs-container');
  if (!c) return;
  c.innerHTML = list.length ? list.map(l => `
    <div class="log-entry">
      <div class="log-icon ${l.type}"><span class="material-symbols-outlined">${l.icon}</span></div>
      <div class="log-body">
        <div style="font-weight:600;">${l.msg}</div>
        <div class="log-meta">${l.meta}</div>
      </div>
      <div class="log-time">${l.time}</div>
    </div>
  `).join('') : '<div style="padding:var(--space-8);text-align:center;color:var(--color-text-dim);font-size:var(--text-sm);">Nenhum log disponível.</div>';
}

window.filterLogs = function() {
  const fNode = document.getElementById('log-filter');
  const f = fNode ? fNode.value : '';
  renderLogs(f ? LOGS.filter(l => l.type === f) : LOGS);
};

window.clearLogs = function() {
  if (!confirm('Limpar todos os logs?')) return;
  LOGS.length = 0;
  renderLogs([]);
  const badge = document.getElementById('log-badge');
  if (badge) badge.style.display = 'none';
  Toast.show('Logs limpos.', 'success');
};

document.addEventListener('DOMContentLoaded', () => {
  renderLogs(LOGS);
});

// ── GLOBAL NOTIFICATION ──────────────────────────────────
window.openNotifModal = function() {
  const m = document.getElementById('modal-notif');
  if(m) m.style.display = 'flex';
};
window.closeNotifModal = function() {
  const m = document.getElementById('modal-notif');
  if(m) m.style.display = 'none';
  const p = document.getElementById('notif-preview');
  if(p) p.style.display = 'none';
};
window.previewNotif = function() {
  const t = document.getElementById('notif-title');
  const title = t ? t.value || '(Sem título)' : '(Sem título)';
  const m = document.getElementById('notif-msg');
  const msg   = m ? m.value || '(Sem mensagem)' : '(Sem mensagem)';
  const tp = document.getElementById('notif-type');
  const type  = tp ? tp.value : 'info';
  
  const colors = { info:'rgba(99,102,241,.15)', warning:'rgba(245,158,84,.12)', danger:'rgba(255,51,102,.12)', success:'rgba(52,211,153,.12)' };
  const icons  = { info:'info', warning:'warning', danger:'error', success:'check_circle' };
  const p = document.getElementById('notif-preview');
  if (p) {
    p.innerHTML = `
      <div style="display:flex;gap:var(--space-3);align-items:flex-start;background:${colors[type]};border-radius:var(--radius-lg);padding:var(--space-4);">
        <span class="material-symbols-outlined" style="font-size:1.1rem;">${icons[type]}</span>
        <div><div style="font-weight:700;font-size:var(--text-sm);">${title}</div><div style="font-size:var(--text-xs);color:var(--color-text-dim);margin-top:2px;">${msg}</div></div>
      </div>
    `;
    p.style.display = 'block';
  }
};
window.sendGlobalNotif = function() {
  const t = document.getElementById('notif-title');
  const title = t ? t.value : '';
  if (!title) { Toast.show('Adiciona um título à notificação.', 'error'); return; }
  window.closeNotifModal();
  Toast.show(`📢 Notificação "${title}" enviada para todos os utilizadores!`, 'success');
};

document.addEventListener('DOMContentLoaded', () => {
  const btnN = document.getElementById('btn-notif-global');
  if (btnN) btnN.addEventListener('click', window.openNotifModal);
  const btnNQ = document.getElementById('btn-notif-quick');
  if (btnNQ) btnNQ.addEventListener('click', window.openNotifModal);

  // Close modals on backdrop click
  const modN = document.getElementById('modal-notif');
  if (modN) modN.addEventListener('click', e => { if (e.target === e.currentTarget) window.closeNotifModal(); });
  const modA = document.getElementById('modal-action');
  if (modA) modA.addEventListener('click', e => { if (e.target === e.currentTarget) window.closeActionModal(); });
});
