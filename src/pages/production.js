/* Production Tracking Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  const STAGES = [
    'Material Prep',
    'Printing',
    'Die Cutting',
    'Folding & Gluing',
    'Quality Check',
    'Packing & Dispatch'
  ];

  function renderProduction(state) {
    const e = PackMe.modals.escapeHtml;
    const tab = state.ui.productionTab || 'stages';
    const stageFilter = state.ui.productionStageFilter || 'All';

    const stageCounts = STAGES.map(function (st) {
      const count = state.orders.filter(function (o) { return o.stage === st; }).length;
      return { stage: st, count: count };
    });

    const filteredOrders = state.orders.filter(function (o) {
      return stageFilter === 'All' || o.stage === stageFilter;
    });

    const pipelineCardsHtml = stageCounts
      .map(function (item) {
        const isActive = stageFilter === item.stage;
        return `
          <button type="button" class="stage-pill-card ${isActive ? 'active' : ''}" data-stage-filter="${e(item.stage)}" style="text-align:left;">
            <div class="stage-pill-label">${e(item.stage)}</div>
            <div class="stage-pill-count">${item.count}</div>
          </button>
        `;
      })
      .join('');

    const prodRowsHtml = filteredOrders
      .map(function (o) {
        const isDone = o.status === 'Completed' || o.progress >= 100;
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(o.id)}</td>
            <td>
              <div style="font-weight:500;color:#FFFFFF;">${e(o.packagingType)}</div>
              <div style="font-size:12px;color:#8B95A1;">${e(o.client)}</div>
            </td>
            <td>
              <select class="filter-select" style="height:34px;font-size:12.5px;" data-prod-stage="${e(o.id)}">
                ${STAGES.map(function (st) {
                  return '<option value="' + e(st) + '" ' + (o.stage === st ? 'selected' : '') + '>' + e(st) + '</option>';
                }).join('')}
              </select>
            </td>
            <td>${e(o.department)}</td>
            <td>${e(o.assignee)}</td>
            <td style="min-width:165px;">
              <div class="wo-progress-wrap">
                <div class="wo-progress-track">
                  <div class="wo-progress-fill ${isDone ? 'green' : 'blue'}" style="width:${o.progress}%;"></div>
                </div>
                <span class="wo-progress-pct">${o.progress}%</span>
              </div>
            </td>
            <td>${e(o.expectedDelivery)}</td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-secondary btn-sm" data-advance-prod="${e(o.id)}" ${isDone ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>+15%</button>
                <button type="button" class="btn btn-outline btn-sm" data-open-prod-order="${e(o.id)}">Edit</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const machinesHtml = state.machines
      .map(function (m) {
        const pillCls = m.status === 'Running' ? 'green' : m.status === 'Inspection' ? 'amber' : 'muted';
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(m.id)}</td>
            <td>${e(m.name)}</td>
            <td>${e(m.line)}</td>
            <td><span class="status-pill ${pillCls}">${e(m.status)}</span></td>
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

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Production Floor &amp; Tracking</h1>
          <p class="page-subtitle">Track active work orders through printing, converting, and dispatch stages.</p>
        </div>
        <div class="page-actions">
          ${
            stageFilter !== 'All'
              ? '<button type="button" class="btn btn-secondary btn-sm" id="clear-stage-filter">Show All Stages</button>'
              : ''
          }
          <button type="button" class="btn btn-primary" id="prod-add-order-btn">${PackMe.icons.ui.plus} <span>Schedule Batch</span></button>
        </div>
      </div>

      <div class="erp-tabs">
        <button type="button" class="erp-tab ${tab === 'stages' ? 'active' : ''}" data-prod-tab="stages">Production Tracking</button>
        <button type="button" class="erp-tab ${tab === 'machines' ? 'active' : ''}" data-prod-tab="machines">Machines &amp; Lines</button>
      </div>

      ${
        tab === 'stages'
          ? `
          <div class="stages-pipeline">${pipelineCardsHtml}</div>
          <div class="erp-card">
            <div class="erp-card-header">
              <h2 class="erp-card-title" style="font-size:16px;">Active Production Runs ${stageFilter !== 'All' ? '— ' + e(stageFilter) : ''}</h2>
              <span style="font-size:13px;color:#8B95A1;">${filteredOrders.length} batch(es)</span>
            </div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Packaging &amp; Client</th>
                    <th>Production Stage</th>
                    <th>Department</th>
                    <th>Responsible</th>
                    <th>Progress</th>
                    <th>Expected Completion</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${prodRowsHtml || '<tr><td colspan="8" class="empty-state">No production batches currently in this stage.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
          `
          : `
          <div class="erp-card">
            <div class="erp-card-header">
              <h2 class="erp-card-title" style="font-size:16px;">Production Lines &amp; Machine Utilization</h2>
            </div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Machine ID</th>
                    <th>Equipment</th>
                    <th>Production Line</th>
                    <th>Status</th>
                    <th>Utilization</th>
                    <th>Current Batch</th>
                    <th>Next Maintenance</th>
                  </tr>
                </thead>
                <tbody>${machinesHtml}</tbody>
              </table>
            </div>
          </div>
          `
      }
    `;

    return PackMe.shell.render(state, content);
  }

  function bindProduction(root, state) {
    PackMe.shell.bind(root, state);

    root.querySelectorAll('[data-prod-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ productionTab: btn.getAttribute('data-prod-tab') });
      });
    });

    root.querySelectorAll('[data-stage-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const clicked = btn.getAttribute('data-stage-filter');
        const next = state.ui.productionStageFilter === clicked ? 'All' : clicked;
        PackMe.store.setUi({ productionStageFilter: next });
      });
    });

    const clearBtn = root.querySelector('#clear-stage-filter');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        PackMe.store.setUi({ productionStageFilter: 'All' });
      });
    }

    root.querySelectorAll('[data-prod-stage]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        const id = sel.getAttribute('data-prod-stage');
        const nextStage = sel.value;
        const patch = { stage: nextStage };
        if (nextStage === 'Packing & Dispatch') {
          patch.status = 'Completed';
          patch.progress = 100;
        }
        PackMe.store.updateOrder(id, patch);
        PackMe.modals.toast('Moved ' + id + ' to ' + nextStage, 'success');
      });
    });

    root.querySelectorAll('[data-advance-prod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-advance-prod');
        const order = state.orders.find(function (o) { return o.id === id; });
        if (!order) return;
        const nextProg = Math.min(100, (order.progress || 0) + 15);
        const nextStatus = nextProg >= 100 ? 'Completed' : 'In Progress';
        PackMe.store.updateOrder(id, { progress: nextProg, status: nextStatus });
        PackMe.modals.toast(id + ' progress updated to ' + nextProg + '%', 'success');
      });
    });

    root.querySelectorAll('[data-open-prod-order]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.pages.orders.openOrderModal(btn.getAttribute('data-open-prod-order'));
      });
    });

    const schedBtn = root.querySelector('#prod-add-order-btn');
    if (schedBtn) {
      schedBtn.addEventListener('click', function () {
        PackMe.store.navigate('orders');
      });
    }
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.production = {
    render: renderProduction,
    bind: bindProduction
  };
})(window);
