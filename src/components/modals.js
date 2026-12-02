/* Reusable Modal Dialogs & Toast Notifications for PackMe ERP */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(message, type) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const item = document.createElement('div');
    item.className = 'toast ' + (type || 'info');
    item.innerHTML = '<span>' + escapeHtml(message) + '</span>';
    container.appendChild(item);
    setTimeout(function () {
      item.remove();
    }, 3200);
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openModal(options) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    const sizeClass = options.size ? 'modal-' + options.size : '';
    root.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true" role="dialog" aria-modal="true" aria-label="${escapeHtml(options.title || 'Dialog')}">
        <div class="modal-card ${sizeClass}">
          <div class="modal-header">
            <h3 class="modal-title">${escapeHtml(options.title || '')}</h3>
            <button type="button" class="btn-icon" data-modal-close="true" aria-label="Close modal">
              ${PackMe.icons.ui.close}
            </button>
          </div>
          <div class="modal-body">${options.bodyHtml || ''}</div>
          ${options.footerHtml ? `<div class="modal-footer">${options.footerHtml}</div>` : ''}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-modal-close="true"]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    const backdrop = root.querySelector('[data-modal-backdrop="true"]');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal();
      });
    }
    if (typeof options.onMount === 'function') {
      options.onMount(root, closeModal);
    }
  }

  function openConfirmDialog(title, message, confirmLabel, onConfirm) {
    openModal({
      title: title,
      bodyHtml: `<p style="color:#D1D5DB;font-size:14.5px;line-height:1.6;">${escapeHtml(message)}</p>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-danger" id="confirm-modal-action">${escapeHtml(confirmLabel || 'Confirm')}</button>
      `,
      onMount: function (root, close) {
        const btn = root.querySelector('#confirm-modal-action');
        if (btn) {
          btn.addEventListener('click', function () {
            close();
            if (typeof onConfirm === 'function') onConfirm();
          });
        }
      }
    });
  }

  /* Enquiry & Choose Plan Modal (incorporates Choose your plan@1x.png cleanly) */
  function openEnquireModal(initialTab) {
    const state = PackMe.store.getState();
    let activeTab = initialTab || 'enquiry';
    let billing = state.settings.billingCycle || 'monthly';

    function renderContent() {
      const plansHtml = state.plans
        .map(function (p) {
          const price = billing === 'yearly' ? p.yearly : p.monthly;
          const isCustom = price === 'Custom Pricing';
          return `
            <div class="plan-card ${p.popular ? 'popular' : ''}">
              ${p.popular ? '<span class="plan-badge">Most Popular</span>' : ''}
              <div>
                <h4 style="font-size:16px;font-weight:700;color:#FFFFFF;">${escapeHtml(p.name)}</h4>
                <p style="font-size:12px;color:#9CA3AF;margin-top:4px;min-height:34px;">${escapeHtml(p.desc)}</p>
              </div>
              <div style="margin:4px 0 8px;">
                <span style="font-size:24px;font-weight:700;color:#FFFFFF;">${escapeHtml(price)}</span>
                ${isCustom ? '' : '<span style="font-size:12px;color:#9CA3AF;"> / month</span>'}
              </div>
              <ul class="plan-features">
                ${p.features.map(function (f) { return '<li><span style="color:#0B8BDC;">&#10003;</span> ' + escapeHtml(f) + '</li>'; }).join('')}
              </ul>
              <button type="button" class="btn ${p.popular ? 'btn-primary' : 'btn-outline'} btn-sm" style="margin-top:auto;" data-select-plan="${escapeHtml(p.name)}">
                ${escapeHtml(p.cta)}
              </button>
            </div>
          `;
        })
        .join('');

      return `
        <div class="erp-tabs" style="margin-bottom:20px;">
          <button type="button" class="erp-tab ${activeTab === 'enquiry' ? 'active' : ''}" data-enq-tab="enquiry">Request Demo / Enquiry</button>
          <button type="button" class="erp-tab ${activeTab === 'plans' ? 'active' : ''}" data-enq-tab="plans">Choose Your Plan</button>
        </div>
        ${
          activeTab === 'enquiry'
            ? `
            <form id="enquire-form" style="display:flex;flex-direction:column;gap:14px;">
              <div class="onboarding-grid-2">
                <div class="field-group">
                  <label class="field-label">Full Name</label>
                  <input type="text" class="field-input" name="name" placeholder="Jane Cooper" required />
                </div>
                <div class="field-group">
                  <label class="field-label">Work Email</label>
                  <input type="email" class="field-input" name="email" placeholder="jane@company.com" required />
                </div>
              </div>
              <div class="onboarding-grid-2">
                <div class="field-group">
                  <label class="field-label">Company Name</label>
                  <input type="text" class="field-input" name="company" placeholder="Apex Packaging Pvt Ltd" required />
                </div>
                <div class="field-group">
                  <label class="field-label">Production Focus</label>
                  <div class="select-wrap">
                    <select class="field-select" name="focus">
                      <option value="Corrugated & Cardboard">Corrugated & Cardboard</option>
                      <option value="Folding Cartons & Labels">Folding Cartons & Labels</option>
                      <option value="Flexible Pouches">Flexible Pouches</option>
                      <option value="Full-Cycle ERP">Full-Cycle ERP</option>
                    </select>
                    <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
                  </div>
                </div>
              </div>
              <div class="field-group">
                <label class="field-label">Message / Plant Requirements</label>
                <textarea class="field-textarea" name="notes" placeholder="Tell us about your team size, shift lines, and packaging volume..."></textarea>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:4px;">
                <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
                <button type="submit" class="btn btn-primary">Send Demo Request</button>
              </div>
            </form>
            `
            : `
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
              <div>
                <h4 style="font-size:17px;font-weight:700;color:#FFFFFF;">Choose the right plan for your business</h4>
                <p style="font-size:12.5px;color:#9CA3AF;margin-top:2px;">Prices shown in INR. Yearly savings are a prototype pricing assumption.</p>
              </div>
              <div class="erp-tabs" style="margin-bottom:0;">
                <button type="button" class="erp-tab ${billing === 'monthly' ? 'active' : ''}" data-billing="monthly">Monthly</button>
                <button type="button" class="erp-tab ${billing === 'yearly' ? 'active' : ''}" data-billing="yearly">Yearly (Save 20%)</button>
              </div>
            </div>
            <div class="plans-grid">${plansHtml}</div>
            `
        }
      `;
    }

    openModal({
      title: 'PackMe ERP — Sales & Plans',
      size: 'xl',
      bodyHtml: renderContent(),
      onMount: function (root, close) {
        function bindInner() {
          root.querySelectorAll('[data-enq-tab]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              activeTab = btn.getAttribute('data-enq-tab');
              root.querySelector('.modal-body').innerHTML = renderContent();
              bindInner();
            });
          });
          root.querySelectorAll('[data-billing]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              billing = btn.getAttribute('data-billing');
              PackMe.store.updateSettings({ billingCycle: billing });
              root.querySelector('.modal-body').innerHTML = renderContent();
              bindInner();
            });
          });
          root.querySelectorAll('[data-select-plan]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              const plan = btn.getAttribute('data-select-plan');
              PackMe.store.updateSettings({ plan: plan });
              close();
              toast('Selected ' + plan + ' plan (prototype demo).', 'success');
              PackMe.store.setOnboardingStep(1);
            });
          });
          root.querySelectorAll('[data-modal-close="true"]').forEach(function (b) {
            b.addEventListener('click', close);
          });
          const form = root.querySelector('#enquire-form');
          if (form) {
            form.addEventListener('submit', function (e) {
              e.preventDefault();
              close();
              toast('Demo request submitted! Launching workspace setup.', 'success');
            });
          }
        }
        bindInner();
      }
    });
  }

  PackMe.modals = {
    escapeHtml: escapeHtml,
    toast: toast,
    open: openModal,
    close: closeModal,
    confirm: openConfirmDialog,
    openEnquire: openEnquireModal
  };
})(window);
