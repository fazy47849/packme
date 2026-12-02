/* Quality Control Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function qcBadge(status) {
    if (status === 'Pass') return 'green';
    if (status === 'Needs Review') return 'amber';
    return 'blue';
  }

  function openInspectionModal(qc) {
    const e = PackMe.modals.escapeHtml;
    const checks = qc.checklist || { dimensions: true, printRegistration: true, sealStrength: true, surfaceFinish: true };

    PackMe.modals.open({
      title: 'Quality Inspection — ' + qc.id + ' (' + qc.orderId + ')',
      size: 'lg',
      bodyHtml: `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px;">
          <div class="erp-stat-card" style="padding:12px 14px;">
            <div class="erp-stat-label">Packaging Product</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;">${e(qc.product)}</div>
          </div>
          <div class="erp-stat-card" style="padding:12px 14px;">
            <div class="erp-stat-label">Assigned QC Staff</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;">${e(qc.inspector)}</div>
          </div>
          <div class="erp-stat-card" style="padding:12px 14px;">
            <div class="erp-stat-label">Sample / Defect Rate</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;">${e(qc.sampleSize)} • ${e(qc.defectRate)}</div>
          </div>
        </div>

        <form id="qc-inspect-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="erp-card" style="padding:14px 16px;">
            <div style="font-size:13.5px;font-weight:600;color:#FFFFFF;margin-bottom:10px;">Inspection Criteria Checklist</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
                <input type="checkbox" name="dimensions" ${checks.dimensions ? 'checked' : ''} style="accent-color:#0B8BDC;" />
                <span>Dimensional &amp; Crease Tolerance</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
                <input type="checkbox" name="printRegistration" ${checks.printRegistration ? 'checked' : ''} style="accent-color:#0B8BDC;" />
                <span>Print Color &amp; Registration</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
                <input type="checkbox" name="sealStrength" ${checks.sealStrength ? 'checked' : ''} style="accent-color:#0B8BDC;" />
                <span>Glue / Seal Integrity Test</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
                <input type="checkbox" name="surfaceFinish" ${checks.surfaceFinish ? 'checked' : ''} style="accent-color:#0B8BDC;" />
                <span>Lamination &amp; Surface Finish</span>
              </label>
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Measured Defect Rate</label>
              <input type="text" class="field-input" name="defectRate" value="${e(qc.defectRate)}" placeholder="e.g. 0.8%" />
            </div>
            <div class="field-group">
              <label class="field-label">Inspection Status</label>
              <div class="select-wrap">
                <select class="field-select" name="status">
                  <option value="Pass" ${qc.status === 'Pass' ? 'selected' : ''}>Pass</option>
                  <option value="Needs Review" ${qc.status === 'Needs Review' ? 'selected' : ''}>Needs Review</option>
                  <option value="Pending" ${qc.status === 'Pending' ? 'selected' : ''}>Pending</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Inspector Notes</label>
            <textarea class="field-textarea" name="notes">${e(qc.notes || '')}</textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="qc-flag-review">Flag Needs Review</button>
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-primary" id="qc-save-btn">Save Inspection</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#qc-inspect-form');
        function saveWithStatus(overrideStatus) {
          const nextStatus = overrideStatus || form.status.value;
          PackMe.store.updateQualityCheck(qc.id, {
            status: nextStatus,
            defectRate: form.defectRate.value.trim() || '0.0%',
            notes: form.notes.value.trim(),
            checklist: {
              dimensions: form.dimensions.checked,
              printRegistration: form.printRegistration.checked,
              sealStrength: form.sealStrength.checked,
              surfaceFinish: form.surfaceFinish.checked
            }
          });
          close();
          PackMe.modals.toast('Inspection ' + qc.id + ' saved as ' + nextStatus, 'success');
        }
        root.querySelector('#qc-save-btn').addEventListener('click', function () { saveWithStatus(null); });
        root.querySelector('#qc-flag-review').addEventListener('click', function () { saveWithStatus('Needs Review'); });
      }
    });
  }

  function openNewQcModal() {
    const state = PackMe.store.getState();
    const e = PackMe.modals.escapeHtml;
    PackMe.modals.open({
      title: 'Log New Quality Inspection',
      bodyHtml: `
        <form id="new-qc-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Order Reference</label>
              <div class="select-wrap">
                <select class="field-select" name="orderId">
                  ${state.orders.map(function (o) {
                    return '<option value="' + e(o.id) + '">' + e(o.id + ' — ' + o.packagingType) + '</option>';
                  }).join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Assigned QC Staff</label>
              <input type="text" class="field-input" name="inspector" value="Jane Cooper" required />
            </div>
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Sample Size</label>
              <input type="text" class="field-input" name="sampleSize" value="100 units" required />
            </div>
            <div class="field-group">
              <label class="field-label">Initial Status</label>
              <div class="select-wrap">
                <select class="field-select" name="status">
                  <option value="Pending">Pending</option>
                  <option value="Pass">Pass</option>
                  <option value="Needs Review">Needs Review</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">Inspection Notes</label>
            <textarea class="field-textarea" name="notes" placeholder="Enter sample observations..."></textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-primary" id="submit-new-qc">Create QC Check</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#new-qc-form');
        root.querySelector('#submit-new-qc').addEventListener('click', function () {
          const order = state.orders.find(function (o) { return o.id === form.orderId.value; });
          PackMe.store.addQualityCheck({
            orderId: form.orderId.value,
            product: order ? order.packagingType : 'Packaging Batch',
            inspector: form.inspector.value.trim() || 'Jane Cooper',
            sampleSize: form.sampleSize.value.trim() || '100 units',
            defectRate: form.status.value === 'Pass' ? '0.5%' : '—',
            status: form.status.value,
            notes: form.notes.value.trim()
          });
          close();
          PackMe.modals.toast('Added new quality inspection batch', 'success');
        });
      }
    });
  }

  function renderQuality(state) {
    const e = PackMe.modals.escapeHtml;
    const tab = state.ui.qcTab || 'All';
    const search = (state.ui.qcSearch || '').trim().toLowerCase();

    const filtered = state.qualityChecks.filter(function (q) {
      if (tab !== 'All' && q.status !== tab) return false;
      if (search) {
        return (
          q.id.toLowerCase().includes(search) ||
          q.orderId.toLowerCase().includes(search) ||
          q.product.toLowerCase().includes(search) ||
          q.inspector.toLowerCase().includes(search)
        );
      }
      return true;
    });

    const passCount = state.qualityChecks.filter(function (q) { return q.status === 'Pass'; }).length;
    const reviewCount = state.qualityChecks.filter(function (q) { return q.status === 'Needs Review'; }).length;
    const pendingCount = state.qualityChecks.filter(function (q) { return q.status === 'Pending'; }).length;

    const rowsHtml = filtered
      .map(function (q) {
        return `
          <tr>
            <td style="font-weight:600;color:#FFFFFF;">${e(q.id)}</td>
            <td>${e(q.orderId)}</td>
            <td>${e(q.product)}</td>
            <td>${e(q.inspector)}</td>
            <td>${e(q.sampleSize)}</td>
            <td>${e(q.defectRate)}</td>
            <td><span class="status-pill ${qcBadge(q.status)}">${e(q.status)}</span></td>
            <td>
              <button type="button" class="btn btn-secondary btn-sm" data-open-qc="${e(q.id)}">Inspect</button>
            </td>
          </tr>
        `;
      })
      .join('');

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Quality Control</h1>
          <p class="page-subtitle">Manage batch inspection checklists, Pass / Needs Review status, and defect logs.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="new-qc-btn">
            ${PackMe.icons.ui.plus}
            <span>Log Inspection</span>
          </button>
        </div>
      </div>

      <div class="erp-stats-row">
        <div class="erp-stat-card"><div class="erp-stat-label">Total Checks</div><div class="erp-stat-value">${state.qualityChecks.length}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Passed Batches</div><div class="erp-stat-value text-green">${passCount}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Needs Review</div><div class="erp-stat-value" style="color:#FBBF24;">${reviewCount}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Pending Inspection</div><div class="erp-stat-value">${pendingCount}</div></div>
      </div>

      <div class="erp-card">
        <div class="erp-toolbar">
          <div class="erp-tabs" style="margin-bottom:0;">
            ${['All', 'Pass', 'Needs Review', 'Pending']
              .map(function (st) {
                return '<button type="button" class="erp-tab ' + (tab === st ? 'active' : '') + '" data-qc-tab="' + st + '">' + st + '</button>';
              })
              .join('')}
          </div>
          <div class="search-inline">
            ${PackMe.icons.ui.search}
            <input type="search" id="qc-search-input" placeholder="Search QC ID, order, or inspector..." value="${e(state.ui.qcSearch || '')}" />
          </div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>QC ID</th>
                <th>Order Reference</th>
                <th>Packaging Product</th>
                <th>Assigned QC Staff</th>
                <th>Sample Size</th>
                <th>Defect Rate</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="8" class="empty-state">No quality check records match your filter.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    return PackMe.shell.render(state, content);
  }

  function bindQuality(root, state) {
    PackMe.shell.bind(root, state);

    root.querySelectorAll('[data-qc-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ qcTab: btn.getAttribute('data-qc-tab') });
      });
    });

    const searchInput = root.querySelector('#qc-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const pos = searchInput.selectionStart;
        PackMe.store.setUi({ qcSearch: searchInput.value });
        const fresh = document.getElementById('qc-search-input');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    const newBtn = root.querySelector('#new-qc-btn');
    if (newBtn) newBtn.addEventListener('click', openNewQcModal);

    root.querySelectorAll('[data-open-qc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qc = state.qualityChecks.find(function (q) { return q.id === btn.getAttribute('data-open-qc'); });
        if (qc) openInspectionModal(qc);
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.quality = {
    render: renderQuality,
    bind: bindQuality
  };
})(window);
