/**
 * VOID — DataTable Component
 * Renders an interactive data table with dynamic column mapping and improved styling.
 */

const DataTable = (() => {

  // ── Helpers ────────────────────────────────────────────────

  /** Render an avatar circle with initials. */
  function _avatar(initials) {
    return `
      <div class="table-avatar">
        ${initials}
      </div>
    `;
  }

  /** Render the HWID code chip. */
  function _hwidChip(hwid) {
    if (!hwid) return '';
    return `<code class="hwid-chip">${hwid}</code>`;
  }

  /** Render the row action buttons. */
  function _actions(row) {
    return `
      <div class="flex gap-2 justify-end">
        <button class="btn btn-icon btn-sm" title="Ver Chaves">
          <span class="material-symbols-outlined">key</span>
        </button>
        <button class="btn btn-icon btn-sm" title="Repor Password">
          <span class="material-symbols-outlined">lock_reset</span>
        </button>
        <button class="btn btn-icon btn-danger btn-sm" title="Banir Utilizador"
                ${row.banModal ? `data-modal-open="${row.banModal}"` : ''}>
          <span class="material-symbols-outlined">block</span>
        </button>
      </div>
    `;
  }

  /** Render a single cell based on column config and row data. */
  function _renderCell(col, row) {
    const value = row[col.key];

    if (col.render) {
      return col.render(value, row);
    }

    // Special column rendering
    switch (col.key) {
      case 'name':
        return `
          <div class="flex items-center gap-3">
            ${_avatar(row.initials || '??')}
            <div>
              <p class="table-row-title">${row.name || 'Sem nome'}</p>
              <p class="table-row-sub">${row.email || ''}</p>
            </div>
          </div>
        `;
      
      case 'hwid':
        return _hwidChip(value);

      case 'keys':
        return `<button class="badge badge-primary hover-glow" style="cursor:pointer; min-width:2.5rem; justify-content:center;">${value}</button>`;

      case 'status':
        const statusVal = value || 'Ativo';
        const statusType = statusVal === 'Ativo' ? 'success' : (statusVal === 'Banido' ? 'danger' : 'warning');
        return `<span class="badge badge-${statusType}">${statusVal}</span>`;

      case 'actions':
        return _actions(row);

      default:
        return value !== undefined ? value : '';
    }
  }

  /** Build a single <tr>. */
  function _row(row, columns, mobileActiveKey) {
    return `
      <tr>
        ${columns.map(col => {
          const isHiddenOnMobile = !col.alwaysVisible && col.key !== mobileActiveKey;
          const classes = [
            `col-${col.key}`,
            isHiddenOnMobile ? 'desktop-only' : ''
          ].filter(Boolean).join(' ');

          const style = col.align ? `text-align:${col.align};` : '';

          return `
            <td class="${classes}" style="${style}">
              ${_renderCell(col, row)}
            </td>
          `;
        }).join('')}
      </tr>
    `;
  }

  /** Build the mobile column selector dropdown. */
  function _mobileColumnSelect(mobileColumns, tableId, activeKey) {
    const options = mobileColumns.map(col =>
      `<option value="${col.key}"${col.key === activeKey ? ' selected' : ''}>${col.label}</option>`
    ).join('');

    return `
      <div class="mobile-only admin-column-select-wrapper">
        <select class="admin-column-select" data-table-select="${tableId}">
          ${options}
        </select>
        <span class="material-symbols-outlined select-chevron">expand_more</span>
      </div>
    `;
  }

  /** Build the <thead>. */
  function _thead(columns, tableId) {
    const mobileSwitch = columns.filter(c => !c.alwaysVisible);
    const defaultMobile = mobileSwitch.find(c => c.mobileDefault) || mobileSwitch[0];

    return `
      <thead>
        <tr>
          ${columns.map(col => {
            const isSwitchable = mobileSwitch.includes(col);
            const isHiddenOnMobile = isSwitchable && col.key !== defaultMobile?.key;
            
            const classes = [
              `col-${col.key}`,
              isHiddenOnMobile ? 'desktop-only' : ''
            ].filter(Boolean).join(' ');

            const style = col.align ? `text-align:${col.align};` : '';

            // Selector is injected into EVERY switchable column header
            // so it stays visible when we swap columns on mobile
            const content = isSwitchable
              ? `<span class="desktop-only">${col.label}</span>
                 ${_mobileColumnSelect(mobileSwitch, tableId, col.key)}`
              : col.label;

            return `
              <th scope="col" class="${classes}" style="${style}">
                ${content}
              </th>
            `;
          }).join('')}
        </tr>
      </thead>
    `;
  }

  /** Build the pagination strip. */
  function _pagination(pagination) {
    if (!pagination) return '';
    const { showing, total, unit = 'itens', pages = [], current = 1 } = pagination;

    const pageButtons = pages.map(p => `
      <button class="btn-pagination ${p === current ? 'is-active' : ''}"
              aria-label="Página ${p}"
              ${p === current ? 'aria-current="page"' : ''}>${p}</button>
    `).join('');

    return `
      <div class="table-pagination">
        <div class="table-pagination__info">
          A mostrar
          <span class="highlight">${showing}</span>
          de
          <span class="highlight">${total}</span>
          ${unit}
        </div>
        <div class="table-pagination__actions">
          <button class="btn-pagination btn-pagination--arrow" aria-label="Página anterior" disabled>
            <span class="material-symbols-outlined">chevron_left</span>
          </button>
          <div class="table-pagination__pages">
            ${pageButtons}
          </div>
          <button class="btn-pagination btn-pagination--arrow" aria-label="Página seguinte">
            <span class="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    `;
  }

  // ── Column toggle logic ─────────────────────────────────────

  function _initColumnToggle(table, tableId, colKeys) {
    // Find all selectors for this table (one in each switchable header)
    const selectors = table.querySelectorAll(`[data-table-select="${tableId}"]`);
    if (!selectors.length || !table) return;

    const updateColumns = (selected) => {
      colKeys.forEach(key => {
        table.querySelectorAll(`.col-${key}`).forEach(el => {
          if (key === selected) {
            el.classList.remove('desktop-only');
          } else {
            el.classList.add('desktop-only');
          }
        });
      });

      // Sync all selectors to show the same value
      selectors.forEach(s => s.value = selected);
    };

    // Listen to ALL selectors
    selectors.forEach(s => {
      s.addEventListener('change', (e) => updateColumns(e.target.value));
    });

    // Initial sync
    if (selectors[0]) {
      updateColumns(selectors[0].value);
    }
  }

  // ── Public API ──────────────────────────────────────────────

  function init(selector, props = {}) {
    const container = document.querySelector(selector);
    if (!container) return;

    const {
      tableId    = 'data-table',
      tableLabel = 'Tabela de dados',
      columns    = [],
      rows       = [],
      pagination = null,
    } = props;

    // Determine initial mobile active column
    const mobileSwitch = columns.filter(c => !c.alwaysVisible);
    const defaultMobile = mobileSwitch.find(c => c.mobileDefault) || mobileSwitch[0];

    container.innerHTML = `
      <div class="card card--table" style="padding:0; overflow:hidden;">
        <div class="table-scroll-container">
          <table class="data-table" id="${tableId}" aria-label="${tableLabel}">
            ${_thead(columns, tableId)}
            <tbody>
              ${rows.map(r => _row(r, columns, defaultMobile?.key)).join('')}
            </tbody>
          </table>
        </div>
        ${_pagination(pagination)}
      </div>
    `;

    // Wire column toggle after render
    const switchableKeys = columns
      .filter(c => !c.alwaysVisible)
      .map(c => c.key);

    _initColumnToggle(
      document.getElementById(tableId),
      tableId,
      switchableKeys
    );
  }

  return { init };
})();
