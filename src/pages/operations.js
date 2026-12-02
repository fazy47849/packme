/* Operational Sidebar Pages: Inventory, Machines, Suppliers */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function renderInventory(state) {
    const e = PackMe.modals.escapeHtml;
    const rows = state.inventory
      .map(function (item) {
        const cls = item.status === 'In Stock' ? 'green' : 'amber';
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(item.sku)}</td>
            <td>${e(item.name)}</td>
            <td>${e(item.category)}</td>
            <td>${e(item.stock)}</td>
            <td>${e(item.reorderPoint)}</td>
            <td><span class="status-pill ${cls}">${e(item.status)}</span></td>
          </tr>
        `;
      })
      .join('');

    return PackMe.shell.render(
      state,
      `
      <div class="page-header">
        <div>
          <h1 class="page-title">Raw Materials &amp; Inventory</h1>
          <p class="page-subtitle">Track corrugated sheets, paperboard, films, inks, and adhesive stock levels.</p>
        </div>
      </div>
      <div class="erp-card">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Material Description</th>
                <th>Category</th>
                <th>Available Stock</th>
                <th>Reorder Threshold</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      `
    );
  }

  function renderMachines(state) {
    const e = PackMe.modals.escapeHtml;
    const rows = state.machines
      .map(function (m) {
        const cls = m.status === 'Running' ? 'green' : m.status === 'Inspection' ? 'amber' : 'muted';
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(m.id)}</td>
            <td>${e(m.name)}</td>
            <td>${e(m.line)}</td>
            <td><span class="status-pill ${cls}">${e(m.status)}</span></td>
            <td>
              <div class="wo-progress-wrap">
                <div class="wo-progress-track">
                  <div class="wo-progress-fill blue" style="width:${m.utilization}%;"></div>
                </div>
                <span class="wo-progress-pct">${m.utilization}%</span>
              </div>
            </td>
            <td>${e(m.currentOrder)}</td>
            <td>${e(m.nextService)}</td>
          </tr>
        `;
      })
      .join('');

    return PackMe.shell.render(
      state,
      `
      <div class="page-header">
        <div>
          <h1 class="page-title">Machines &amp; Equipment</h1>
          <p class="page-subtitle">Monitor live press utilization, die-cutter status, and maintenance schedules.</p>
        </div>
      </div>
      <div class="erp-card">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Machine ID</th>
                <th>Equipment</th>
                <th>Line</th>
                <th>Status</th>
                <th>Utilization</th>
                <th>Active Order</th>
                <th>Next Service</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      `
    );
  }

  function renderSuppliers(state) {
    const e = PackMe.modals.escapeHtml;
    const rows = state.suppliers
      .map(function (s) {
        const cls = s.status === 'Verified' ? 'green' : 'amber';
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(s.id)}</td>
            <td>${e(s.name)}</td>
            <td>${e(s.material)}</td>
            <td>${e(s.leadTime)}</td>
            <td>${e(s.rating)} / 5.0</td>
            <td><span class="status-pill ${cls}">${e(s.status)}</span></td>
          </tr>
        `;
      })
      .join('');

    return PackMe.shell.render(
      state,
      `
      <div class="page-header">
        <div>
          <h1 class="page-title">Packaging Suppliers</h1>
          <p class="page-subtitle">Approved vendors for board stock, laminate film, inks, and adhesives.</p>
        </div>
      </div>
      <div class="erp-card">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Vendor ID</th>
                <th>Supplier Name</th>
                <th>Primary Materials</th>
                <th>Avg Lead Time</th>
                <th>Quality Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      `
    );
  }

  function bindBasic(root, state) {
    PackMe.shell.bind(root, state);
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.inventory = { render: renderInventory, bind: bindBasic };
  PackMe.pages.machines = { render: renderMachines, bind: bindBasic };
  PackMe.pages.suppliers = { render: renderSuppliers, bind: bindBasic };
})(window);
