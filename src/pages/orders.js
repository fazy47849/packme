/* Orders Management Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function statusPillClass(status) {
    if (status === 'Completed') return 'green';
    if (status === 'In Progress') return 'blue';
    return 'amber';
  }

  function openOrderModal(orderId) {
    const state = PackMe.store.getState();
    const order = state.orders.find(function (o) { return o.id === orderId; });
    if (!order) return;

    const e = PackMe.modals.escapeHtml;
    PackMe.modals.open({
      title: 'Order Details — ' + order.id,
      size: 'lg',
      bodyHtml: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;">
          <div class="erp-stat-card" style="padding:14px;">
            <div class="erp-stat-label">Client</div>
            <div style="font-size:16px;font-weight:600;margin-top:4px;">${e(order.client)}</div>
            <div class="erp-stat-note">${e(order.packagingType)}</div>
          </div>
          <div class="erp-stat-card" style="padding:14px;">
            <div class="erp-stat-label">Quantity &amp; Material</div>
            <div style="font-size:16px;font-weight:600;margin-top:4px;">${Number(order.quantity).toLocaleString()} units</div>
            <div class="erp-stat-note">${e(order.material)}</div>
          </div>
        </div>

        <form id="order-detail-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Current Status</label>
              <div class="select-wrap">
                <select class="field-select" name="status">
                  <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                  <option value="In Progress" ${order.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                  <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Production Stage</label>
              <div class="select-wrap">
                <select class="field-select" name="stage">
                  ${['Material Prep', 'Printing', 'Die Cutting', 'Folding & Gluing', 'Quality Check', 'Packing & Dispatch']
                    .map(function (st) {
                      return '<option value="' + e(st) + '" ' + (order.stage === st ? 'selected' : '') + '>' + e(st) + '</option>';
                    })
                    .join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Expected Delivery</label>
              <input type="date" class="field-input" name="expectedDelivery" value="${e(order.expectedDelivery)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Progress (<span id="order-prog-val">${order.progress}</span>%)</label>
              <input type="range" min="0" max="100" step="5" name="progress" value="${order.progress}" style="margin-top:12px;accent-color:#0B8BDC;" />
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Production Specifications &amp; Notes</label>
            <textarea class="field-textarea" name="notes">${e(order.notes || '')}</textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-danger" id="delete-order-btn" style="margin-right:auto;">Delete Order</button>
        <button type="button" class="btn btn-secondary" data-modal-close="true">Close</button>
        <button type="button" class="btn btn-primary" id="save-order-btn">Save Changes</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#order-detail-form');
        const slider = form.querySelector('input[name="progress"]');
        const label = root.querySelector('#order-prog-val');
        slider.addEventListener('input', function () {
          label.textContent = slider.value;
        });

        root.querySelector('#save-order-btn').addEventListener('click', function () {
          const status = form.status.value;
          const progress = status === 'Completed' ? 100 : Number(slider.value);
          PackMe.store.updateOrder(order.id, {
            status: status,
            stage: form.stage.value,
            expectedDelivery: form.expectedDelivery.value,
            progress: progress,
            notes: form.notes.value
          });
          close();
          PackMe.modals.toast('Updated work order ' + order.id, 'success');
        });

        root.querySelector('#delete-order-btn').addEventListener('click', function () {
          close();
          PackMe.modals.confirm(
            'Delete Order ' + order.id,
            'Are you sure you want to remove ' + order.id + ' for ' + order.client + '?',
            'Delete Order',
            function () {
              PackMe.store.deleteOrder(order.id);
              PackMe.modals.toast('Order ' + order.id + ' removed');
            }
          );
        });
      }
    });
  }

  function openNewOrderModal() {
    const e = PackMe.modals.escapeHtml;
    const types = [
      'Corrugated Mailer Boxes',
      'Folding Pharma Cartons',
      'Rigid Gift Cartons',
      'Stand-Up Barrier Pouches',
      'Waterproof Bottle Labels',
      'Window Pastry Cartons',
      'Heavy-Duty Shipping Cartons'
    ];
    PackMe.modals.open({
      title: 'Create New Packaging Order',
      bodyHtml: `
        <form id="new-order-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="field-group">
            <label class="field-label">Client Name</label>
            <input type="text" class="field-input" name="client" placeholder="e.g. Summit Roasters Ltd." required />
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Packaging Type</label>
              <div class="select-wrap">
                <select class="field-select" name="packagingType">
                  ${types.map(function (t) { return '<option value="' + e(t) + '">' + e(t) + '</option>'; }).join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Quantity (units)</label>
              <input type="number" min="100" step="100" class="field-input" name="quantity" value="5000" required />
            </div>
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Material Grade</label>
              <input type="text" class="field-input" name="material" placeholder="3-Ply E-Flute Kraft" value="3-Ply E-Flute Kraft" />
            </div>
            <div class="field-group">
              <label class="field-label">Expected Delivery</label>
              <input type="date" class="field-input" name="expectedDelivery" value="2026-05-12" required />
            </div>
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Assigned Lead</label>
              <input type="text" class="field-input" name="assignee" value="Wade Warren" />
            </div>
            <div class="field-group">
              <label class="field-label">Initial Status</label>
              <div class="select-wrap">
                <select class="field-select" name="status">
                  <option value="Pending">Pending</option>
                  <option value="In Progress" selected>In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">Production Notes</label>
            <textarea class="field-textarea" name="notes" placeholder="Print finish, die-cut line, or pallet specs..."></textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-primary" id="create-order-submit">Create Order</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#new-order-form');
        root.querySelector('#create-order-submit').addEventListener('click', function () {
          const client = form.client.value.trim();
          const qty = Number(form.quantity.value);
          if (!client || !qty || qty < 1) {
            PackMe.modals.toast('Please enter a valid client name and quantity.', 'error');
            return;
          }
          const created = PackMe.store.addOrder({
            client: client,
            packagingType: form.packagingType.value,
            quantity: qty,
            material: form.material.value.trim() || 'Corrugated Board',
            expectedDelivery: form.expectedDelivery.value,
            assignee: form.assignee.value.trim() || 'Wade Warren',
            status: form.status.value,
            notes: form.notes.value.trim()
          });
          close();
          PackMe.modals.toast('Created work order ' + created.id, 'success');
        });
      }
    });
  }

  function renderOrders(state) {
    const e = PackMe.modals.escapeHtml;
    const statusFilter = state.ui.ordersFilterStatus || 'All';
    const typeFilter = state.ui.ordersFilterType || 'All';
    const search = (state.ui.ordersSearch || '').trim().toLowerCase();

    const packagingTypes = Array.from(
      new Set(state.orders.map(function (o) { return o.packagingType; }))
    );

    const filtered = state.orders.filter(function (o) {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false;
      if (typeFilter !== 'All' && o.packagingType !== typeFilter) return false;
      if (search) {
        const match =
          o.id.toLowerCase().includes(search) ||
          o.client.toLowerCase().includes(search) ||
          o.packagingType.toLowerCase().includes(search);
        if (!match) return false;
      }
      return true;
    });

    const totalUnits = state.orders.reduce(function (acc, o) { return acc + Number(o.quantity || 0); }, 0);
    const inProgressCount = state.orders.filter(function (o) { return o.status === 'In Progress'; }).length;
    const completedCount = state.orders.filter(function (o) { return o.status === 'Completed'; }).length;

    const rowsHtml = filtered
      .map(function (o) {
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(o.id)}</td>
            <td>${e(o.client)}</td>
            <td>${e(o.packagingType)}</td>
            <td>${Number(o.quantity).toLocaleString()}</td>
            <td>${e(o.orderDate)}</td>
            <td>${e(o.expectedDelivery)}</td>
            <td><span class="status-pill ${statusPillClass(o.status)}">${e(o.status)}</span></td>
            <td>
              <button type="button" class="btn btn-secondary btn-sm" data-view-order="${e(o.id)}">View Details</button>
            </td>
          </tr>
        `;
      })
      .join('');

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Orders Management</h1>
          <p class="page-subtitle">Monitor client packaging orders, material specs, and delivery schedules.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="new-order-btn">
            ${PackMe.icons.ui.plus}
            <span>New Order</span>
          </button>
        </div>
      </div>

      <div class="erp-stats-row">
        <div class="erp-stat-card">
          <div class="erp-stat-label">Total Orders</div>
          <div class="erp-stat-value">${state.orders.length}</div>
          <div class="erp-stat-note">Active client batches</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">In Production</div>
          <div class="erp-stat-value">${inProgressCount}</div>
          <div class="erp-stat-note">Across printing &amp; finishing</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">Completed</div>
          <div class="erp-stat-value">${completedCount}</div>
          <div class="erp-stat-note">Ready or dispatched</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">Total Order Volume</div>
          <div class="erp-stat-value">${totalUnits.toLocaleString()}</div>
          <div class="erp-stat-note">Scheduled packaging units</div>
        </div>
      </div>

      <div class="erp-card">
        <div class="erp-toolbar">
          <div class="toolbar-left">
            <div class="search-inline">
              ${PackMe.icons.ui.search}
              <input type="search" id="orders-search-input" placeholder="Search order ID, client, or box type..." value="${e(state.ui.ordersSearch || '')}" />
            </div>
            <select id="orders-status-filter" class="filter-select" aria-label="Filter by status">
              <option value="All" ${statusFilter === 'All' ? 'selected' : ''}>All Statuses</option>
              <option value="In Progress" ${statusFilter === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option value="Pending" ${statusFilter === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Completed" ${statusFilter === 'Completed' ? 'selected' : ''}>Completed</option>
            </select>
            <select id="orders-type-filter" class="filter-select" aria-label="Filter by packaging type">
              <option value="All" ${typeFilter === 'All' ? 'selected' : ''}>All Packaging Types</option>
              ${packagingTypes
                .map(function (t) {
                  return '<option value="' + e(t) + '" ' + (typeFilter === t ? 'selected' : '') + '>' + e(t) + '</option>';
                })
                .join('')}
            </select>
          </div>
          <div class="toolbar-right">
            <span style="font-size:13px;color:#8B95A1;">Showing ${filtered.length} of ${state.orders.length} orders</span>
          </div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Client Name</th>
                <th>Packaging Type</th>
                <th>Quantity</th>
                <th>Order Date</th>
                <th>Expected Delivery</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="8" class="empty-state">No packaging orders match your filters.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    return PackMe.shell.render(state, content);
  }

  function bindOrders(root, state) {
    PackMe.shell.bind(root, state);

    const searchInput = root.querySelector('#orders-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const pos = searchInput.selectionStart;
        PackMe.store.setUi({ ordersSearch: searchInput.value });
        const fresh = document.getElementById('orders-search-input');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    const statusSel = root.querySelector('#orders-status-filter');
    if (statusSel) {
      statusSel.addEventListener('change', function () {
        PackMe.store.setUi({ ordersFilterStatus: statusSel.value });
      });
    }

    const typeSel = root.querySelector('#orders-type-filter');
    if (typeSel) {
      typeSel.addEventListener('change', function () {
        PackMe.store.setUi({ ordersFilterType: typeSel.value });
      });
    }

    const newBtn = root.querySelector('#new-order-btn');
    if (newBtn) newBtn.addEventListener('click', openNewOrderModal);

    root.querySelectorAll('[data-view-order]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openOrderModal(btn.getAttribute('data-view-order'));
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.orders = {
    render: renderOrders,
    bind: bindOrders,
    openOrderModal: openOrderModal
  };
})(window);
