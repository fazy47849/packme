/* Screen 5: Dashboard Overview — Faithful Recreation of dashboard.jpg */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function renderDashboard(state) {
    const d = state.dashboard;
    const timeframe = state.ui.revenueTimeframe || 'Last 30 days';
    const revData = d.revenueByTimeframe[timeframe] || d.revenueByTimeframe['Last 30 days'];
    const workOrders = state.orders.slice(0, 4);

    const woRowsHtml = workOrders
      .map(function (wo) {
        const isCompleted = wo.status === 'Completed';
        const statusCls = isCompleted ? 'completed' : 'progress';
        const barCls = isCompleted ? 'green' : 'blue';
        const statusLabel = isCompleted ? 'Completed' : 'In Progress';
        const pct = isCompleted ? 100 : wo.progress;
        return `
          <tr class="wo-row" data-open-wo="${PackMe.modals.escapeHtml(wo.id)}">
            <td>
              <div class="wo-id-cell">
                ${PackMe.icons.workOrder[wo.iconType] || PackMe.icons.workOrder.blue}
                <span>${PackMe.modals.escapeHtml(wo.id)}</span>
              </div>
            </td>
            <td>
              <span class="wo-status-text ${statusCls}">&gt; ${statusLabel}</span>
            </td>
            <td>
              <div class="wo-progress-wrap">
                <div class="wo-progress-track">
                  <div class="wo-progress-fill ${barCls}" style="width:${pct}%;"></div>
                </div>
                <span class="wo-progress-pct">${pct}%</span>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const legendHtml = d.clients.segments
      .map(function (seg) {
        return `
          <div class="client-legend-row">
            <span class="client-legend-label">
              <span class="legend-dot" style="background:${seg.color};"></span>
              <span>${PackMe.modals.escapeHtml(seg.label)}</span>
            </span>
            <span class="client-legend-val">${seg.pct}%</span>
          </div>
        `;
      })
      .join('');

    const pendingQc = state.qualityChecks.filter(function (q) { return q.status !== 'Pass'; }).slice(0, 3);
    const recentActivities = state.activities.slice(0, 4);

    const innerHtml = `
      <section class="dashboard-grid" aria-label="Dashboard Overview">
        <!-- Top-Left: Product Overview -->
        <article class="erp-card">
          <div class="erp-card-header" style="margin-bottom:6px;">
            <h2 class="erp-card-title">Product Overview</h2>
          </div>
          <div class="chart-subtitle-center">
            <strong>${PackMe.modals.escapeHtml(d.productOverview.subtitle)}</strong>
            <span>${PackMe.modals.escapeHtml(d.productOverview.range)}</span>
          </div>
          ${PackMe.charts.renderProductOverview(d.productOverview)}
        </article>

        <!-- Top-Right: Work Orders -->
        <article class="erp-card">
          <div class="erp-card-header">
            <h2 class="erp-card-title">Work Orders</h2>
            <button type="button" class="erp-card-link" id="dash-view-all-orders">View All</button>
          </div>
          <table class="wo-table">
            <thead>
              <tr>
                <th>Order Id</th>
                <th>Status</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              ${woRowsHtml}
            </tbody>
          </table>
        </article>

        <!-- Mid-Left: Client Overview -->
        <article class="erp-card">
          <div class="erp-card-header" style="margin-bottom:10px;">
            <h2 class="erp-card-title">Client Overview</h2>
          </div>
          <div class="client-overview-body">
            <div class="client-donut-wrap">
              ${PackMe.charts.renderClientDonut(d.clients)}
              <span style="font-size:11px;color:#8B95A1;">${PackMe.modals.escapeHtml(d.clients.range)}</span>
            </div>
            <div class="client-legend">
              ${legendHtml}
            </div>
          </div>
        </article>

        <!-- Mid-Right: Production Summary -->
        <article class="erp-card">
          <div class="erp-card-header" style="margin-bottom:0;">
            <h2 class="erp-card-title">Production Summary</h2>
          </div>
          <div class="prod-summary-sub">Today</div>
          <div class="gauges-row">
            ${PackMe.charts.renderRadialGauge(d.productionSummary.outputValue, 'Total', 'Output', d.productionSummary.outputPct, '#19A739', 140)}
            ${PackMe.charts.renderRadialGauge(d.productionSummary.defectValue, 'Unit', 'Defect', d.productionSummary.defectPct, '#DC2E2F', 286)}
          </div>
        </article>

        <!-- Bottom-Left: 2x2 KPI Grid -->
        <div class="kpi-quad-grid">
          <div class="kpi-card" data-dash-nav="production" role="button" tabindex="0">
            <div class="kpi-icon-ring">${PackMe.icons.kpi.box}</div>
            <div class="kpi-content">
              <span class="kpi-label">Total Output</span>
              <span class="kpi-value">$12,550</span>
              <span class="kpi-trend"><span class="text-green">&#8593;</span> 6% vs last week</span>
            </div>
          </div>

          <div class="kpi-card" data-dash-nav="orders" role="button" tabindex="0">
            <div class="kpi-icon-ring">${PackMe.icons.kpi.clipboard}</div>
            <div class="kpi-content">
              <span class="kpi-label">Active Orders</span>
              <span class="kpi-value">985</span>
              <span class="kpi-trend"><span class="text-green">&#8593;</span> 4% vs last day</span>
            </div>
          </div>

          <div class="kpi-card" data-dash-nav="reports" role="button" tabindex="0">
            <div class="kpi-icon-ring">${PackMe.icons.kpi.efficiency}</div>
            <div class="kpi-content">
              <span class="kpi-label">Efficiency</span>
              <span class="kpi-value">86%</span>
              <span class="kpi-trend"><span class="text-green">&#8593;</span> 4% vs last week</span>
            </div>
          </div>

          <div class="kpi-card" data-dash-nav="quality" role="button" tabindex="0">
            <div class="kpi-icon-ring">${PackMe.icons.kpi.defects}</div>
            <div class="kpi-content">
              <span class="kpi-label">Defects</span>
              <span class="kpi-value">2.5%</span>
              <span class="kpi-trend"><span class="text-red">&#8595;</span> 1.2% vs last week</span>
            </div>
          </div>
        </div>

        <!-- Bottom-Right: Revenue Overview -->
        <article class="erp-card">
          <div class="erp-card-header" style="margin-bottom:8px;">
            <h2 class="erp-card-title">Revenue Overview</h2>
            <div class="select-wrap">
              <select id="revenue-timeframe-select" class="timeframe-select" aria-label="Select revenue timeframe">
                <option value="Last 7 days" ${timeframe === 'Last 7 days' ? 'selected' : ''}>Last 7 days</option>
                <option value="Last 30 days" ${timeframe === 'Last 30 days' ? 'selected' : ''}>Last 30 days</option>
                <option value="Last 90 days" ${timeframe === 'Last 90 days' ? 'selected' : ''}>Last 90 days</option>
              </select>
              <span class="select-chevron" style="right:9px;">${PackMe.icons.ui.chevronDown}</span>
            </div>
          </div>

          ${PackMe.charts.renderRevenueArea(revData)}

          <div class="revenue-mini-row">
            <div class="revenue-mini-card">
              <div class="revenue-mini-ring" style="color:#3898EC;font-weight:700;font-size:15px;">$</div>
              <div>
                <div class="revenue-mini-label">Total Revenue</div>
                <div class="revenue-mini-val">${PackMe.modals.escapeHtml(revData.totalRevenue)}</div>
                <div class="revenue-mini-trend">&#8593; ${PackMe.modals.escapeHtml(revData.revenueTrend)}</div>
              </div>
            </div>

            <div class="revenue-mini-card">
              <div class="revenue-mini-ring" style="color:#3898EC;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
              </div>
              <div>
                <div class="revenue-mini-label">Order Value</div>
                <div class="revenue-mini-val">${PackMe.modals.escapeHtml(revData.orderValue)}</div>
                <div class="revenue-mini-trend">&#8593; ${PackMe.modals.escapeHtml(revData.orderTrend)}</div>
              </div>
            </div>

            <div class="revenue-mini-card">
              <div class="revenue-mini-ring" style="color:#3898EC;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="3.5"/><path d="M5 19c1.5-3.2 4-4.5 7-4.5s5.5 1.3 7 4.5"/></svg>
              </div>
              <div>
                <div class="revenue-mini-label">New Customers</div>
                <div class="revenue-mini-val">${PackMe.modals.escapeHtml(revData.newCustomers)}</div>
                <div class="revenue-mini-trend">&#8593; ${PackMe.modals.escapeHtml(revData.customersTrend)}</div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- Below-the-fold Quick Operations Row (Pending Quality Checks & Recent Activities) -->
      <section class="dashboard-secondary-row" aria-label="Operational Feeds">
        <article class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title" style="font-size:16px;">Pending Quality Checks</h3>
            <button type="button" class="erp-card-link" data-dash-nav="quality">Open QC Queue</button>
          </div>
          <div class="activity-list">
            ${pendingQc
              .map(function (qc) {
                const pillCls = qc.status === 'Needs Review' ? 'amber' : 'blue';
                return `
                  <div class="activity-item">
                    <div>
                      <div class="activity-title">${PackMe.modals.escapeHtml(qc.id)} • ${PackMe.modals.escapeHtml(qc.product)}</div>
                      <div class="activity-meta">Order ${PackMe.modals.escapeHtml(qc.orderId)} • Inspector: ${PackMe.modals.escapeHtml(qc.inspector)}</div>
                    </div>
                    <span class="status-pill ${pillCls}">${PackMe.modals.escapeHtml(qc.status)}</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </article>

        <article class="erp-card">
          <div class="erp-card-header">
            <h3 class="erp-card-title" style="font-size:16px;">Recent Activities</h3>
            <button type="button" class="erp-card-link" data-dash-nav="tasks">View Tasks</button>
          </div>
          <div class="activity-list">
            ${recentActivities
              .map(function (act) {
                return `
                  <div class="activity-item">
                    <div>
                      <div class="activity-title">${PackMe.modals.escapeHtml(act.title)}</div>
                      <div class="activity-meta">${PackMe.modals.escapeHtml(act.meta)}</div>
                    </div>
                    <span class="activity-time">${PackMe.modals.escapeHtml(act.time)}</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </article>
      </section>
    `;

    return PackMe.shell.render(state, innerHtml);
  }

  function bindDashboard(root, state) {
    PackMe.shell.bind(root, state);
    PackMe.charts.bindTooltips(root);

    const viewAllBtn = root.querySelector('#dash-view-all-orders');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', function () {
        PackMe.store.navigate('orders');
      });
    }

    const revSelect = root.querySelector('#revenue-timeframe-select');
    if (revSelect) {
      revSelect.addEventListener('change', function () {
        PackMe.store.setUi({ revenueTimeframe: revSelect.value });
      });
    }

    root.querySelectorAll('[data-dash-nav]').forEach(function (el) {
      el.addEventListener('click', function () {
        PackMe.store.navigate(el.getAttribute('data-dash-nav'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          PackMe.store.navigate(el.getAttribute('data-dash-nav'));
        }
      });
    });

    root.querySelectorAll('[data-open-wo]').forEach(function (row) {
      row.addEventListener('click', function () {
        const orderId = row.getAttribute('data-open-wo');
        if (PackMe.pages.orders && typeof PackMe.pages.orders.openOrderModal === 'function') {
          PackMe.pages.orders.openOrderModal(orderId);
        } else {
          PackMe.store.navigate('orders');
        }
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.overview = {
    render: renderDashboard,
    bind: bindDashboard
  };
})(window);
