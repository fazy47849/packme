/* Reports & Analytics Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function exportOrdersCsv(state) {
    const header = ['Order ID', 'Client', 'Packaging Type', 'Quantity', 'Order Date', 'Expected Delivery', 'Status', 'Progress'];
    const lines = [header.join(',')].concat(
      state.orders.map(function (o) {
        return [o.id, '"' + o.client.replace(/"/g, '""') + '"', '"' + o.packagingType + '"', o.quantity, o.orderDate, o.expectedDelivery, o.status, o.progress + '%'].join(',');
      })
    );
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'packme-erp-production-report.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    PackMe.modals.toast('Exported CSV report (demo data)', 'success');
  }

  function renderReports(state) {
    const totalOrders = state.orders.length;
    const completedOrders = state.orders.filter(function (o) { return o.status === 'Completed'; }).length;
    const completionPct = totalOrders ? Math.round((completedOrders / totalOrders) * 100) : 0;
    const passQc = state.qualityChecks.filter(function (q) { return q.status === 'Pass'; }).length;
    const qcPassPct = state.qualityChecks.length ? Math.round((passQc / state.qualityChecks.length) * 100) : 0;

    const categoryBars = [
      { label: 'Corrugated Mailers & Shipping', pct: 84, valueLabel: '42,000 units', color: '#0B8BDC' },
      { label: 'Folding Pharma & Retail Cartons', pct: 72, valueLabel: '34,500 units', color: '#3252FF' },
      { label: 'Flexible Stand-Up Pouches', pct: 58, valueLabel: '18,000 units', color: '#47B8FF' },
      { label: 'Waterproof Labels & Sleeves', pct: 91, valueLabel: '60,000 units', color: '#19A739' }
    ];

    const deptCompletionBars = [
      { label: 'Offset Printing Line A', pct: 92, valueLabel: '92% on-time', color: '#19A739' },
      { label: 'Die Cutting Line B', pct: 86, valueLabel: '86% on-time', color: '#0B8BDC' },
      { label: 'Folding & Gluing Line C', pct: 88, valueLabel: '88% on-time', color: '#4F91FF' },
      { label: 'Flexible Pouch Converting D', pct: 74, valueLabel: '74% on-time', color: '#F58B1F' }
    ];

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Production &amp; Quality Reports</h1>
          <p class="page-subtitle">Consolidated throughput, order completion, and QC inspection analytics.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="export-report-csv">Export CSV Report</button>
        </div>
      </div>

      <div class="erp-stats-row">
        <div class="erp-stat-card">
          <div class="erp-stat-label">Order Completion Rate</div>
          <div class="erp-stat-value">${completionPct}%</div>
          <div class="erp-stat-note">${completedOrders} of ${totalOrders} orders complete</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">QC First-Pass Yield</div>
          <div class="erp-stat-value text-green">${qcPassPct}%</div>
          <div class="erp-stat-note">${passQc} of ${state.qualityChecks.length} batches passed</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">Avg Machine Utilization</div>
          <div class="erp-stat-value">74%</div>
          <div class="erp-stat-note">Across 5 active lines</div>
        </div>
        <div class="erp-stat-card">
          <div class="erp-stat-label">Monthly Output Value</div>
          <div class="erp-stat-value">$50,200</div>
          <div class="erp-stat-note text-green">&#8593; 8.4% vs prior month</div>
        </div>
      </div>

      <div class="dashboard-grid">
        <article class="erp-card">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Production Output by Packaging Type</h2>
          </div>
          ${PackMe.charts.renderSimpleBarReport(categoryBars)}
        </article>

        <article class="erp-card">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Department On-Time Completion</h2>
          </div>
          ${PackMe.charts.renderSimpleBarReport(deptCompletionBars)}
        </article>

        <article class="erp-card">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Monthly Throughput Trend</h2>
          </div>
          ${PackMe.charts.renderProductOverview(state.dashboard.productOverview)}
        </article>

        <article class="erp-card">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Quality Control Summary</h2>
          </div>
          <div class="gauges-row">
            ${PackMe.charts.renderRadialGauge('97.5%', 'Pass', 'Yield', 92, '#19A739')}
            ${PackMe.charts.renderRadialGauge('2.5%', 'Defect', 'Rate', 24, '#DC2E2F')}
          </div>
        </article>
      </div>
    `;

    return PackMe.shell.render(state, content);
  }

  function bindReports(root, state) {
    PackMe.shell.bind(root, state);
    PackMe.charts.bindTooltips(root);

    const exportBtn = root.querySelector('#export-report-csv');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        exportOrdersCsv(state);
      });
    }
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.reports = {
    render: renderReports,
    bind: bindReports
  };
})(window);
