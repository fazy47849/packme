/* Settings Page: Company Profile, User Profile, Team Settings, Notifications & Plan */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function renderSettings(state) {
    const e = PackMe.modals.escapeHtml;
    const tab = state.ui.settingsTab || 'company';
    const c = state.onboarding.company;
    const u = state.userProfile;
    const s = state.settings;

    let tabBody = '';
    if (tab === 'company') {
      tabBody = `
        <form id="settings-company-form" class="erp-card" style="max-width:740px;">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Company Profile</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="onboarding-grid-2">
              <div class="field-group">
                <label class="field-label">Company Name</label>
                <input type="text" class="field-input" name="name" value="${e(c.name || 'PackMe Packaging Systems')}" />
              </div>
              <div class="field-group">
                <label class="field-label">Industry</label>
                <input type="text" class="field-input" name="industry" value="${e(c.industry || 'Corrugated & Cardboard Packaging')}" />
              </div>
            </div>
            <div class="onboarding-grid-2">
              <div class="field-group">
                <label class="field-label">Production Type</label>
                <input type="text" class="field-input" name="productionType" value="${e(c.productionType || 'Full-Cycle Packaging Manufacturing')}" />
              </div>
              <div class="field-group">
                <label class="field-label">Plant Location</label>
                <input type="text" class="field-input" name="location" value="${e(c.location || 'Chicago, IL (Midwest Hub)')}" />
              </div>
            </div>
            <div class="onboarding-grid-2">
              <div class="field-group">
                <label class="field-label">Company Size</label>
                <input type="text" class="field-input" name="size" value="${e(c.size || '51–200 employees')}" />
              </div>
              <div class="field-group">
                <label class="field-label">Default Shift Schedule</label>
                <input type="text" class="field-input" name="shiftHours" value="${e(s.defaultShiftHours)}" />
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary">Save Company Profile</button>
            </div>
          </div>
        </form>
      `;
    } else if (tab === 'profile') {
      tabBody = `
        <form id="settings-user-form" class="erp-card" style="max-width:740px;">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">User Profile</h2>
          </div>
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
            <img src="${e(u.avatar)}" alt="${e(u.name)}" style="width:58px;height:58px;border-radius:50%;object-fit:cover;border:2px solid #2E343A;" />
            <div>
              <div style="font-size:16px;font-weight:600;color:#FFFFFF;">${e(u.name)}</div>
              <div style="font-size:13px;color:#8B95A1;">${e(u.title)} • Workspace Role: ${e(state.onboarding.selectedRole)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="onboarding-grid-2">
              <div class="field-group">
                <label class="field-label">Full Name</label>
                <input type="text" class="field-input" name="name" value="${e(u.name)}" required />
              </div>
              <div class="field-group">
                <label class="field-label">Job Title</label>
                <input type="text" class="field-input" name="title" value="${e(u.title)}" required />
              </div>
            </div>
            <div class="onboarding-grid-2">
              <div class="field-group">
                <label class="field-label">Email Address</label>
                <input type="email" class="field-input" name="email" value="${e(u.email)}" required />
              </div>
              <div class="field-group">
                <label class="field-label">Phone</label>
                <input type="text" class="field-input" name="phone" value="${e(u.phone)}" />
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary">Update Profile</button>
            </div>
          </div>
        </form>
      `;
    } else if (tab === 'team') {
      tabBody = `
        <div class="erp-card" style="max-width:740px;">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Team &amp; Workflow Settings</h2>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Auto-assign Quality Control Checks</div>
              <div style="font-size:12.5px;color:#8B95A1;">Create a QC inspection automatically when a batch enters Quality Check stage.</div>
            </div>
            <button type="button" class="toggle-switch ${s.autoAssignQc ? 'on' : ''}" data-toggle-setting="autoAssignQc" aria-pressed="${s.autoAssignQc}"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Require Artwork Sign-Off Before Printing</div>
              <div style="font-size:12.5px;color:#8B95A1;">Hold orders in Material Prep until client artwork approval is logged.</div>
            </div>
            <button type="button" class="toggle-switch ${s.requireArtworkApproval ? 'on' : ''}" data-toggle-setting="requireArtworkApproval" aria-pressed="${s.requireArtworkApproval}"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Allow Operators to Claim Open Tasks</div>
              <div style="font-size:12.5px;color:#8B95A1;">Permit production staff to self-assign unassigned shift tasks.</div>
            </div>
            <button type="button" class="toggle-switch ${s.teamDefaults.allowSelfTaskAssign ? 'on' : ''}" data-toggle-team="allowSelfTaskAssign" aria-pressed="${s.teamDefaults.allowSelfTaskAssign}"></button>
          </div>
        </div>
      `;
    } else if (tab === 'notifications') {
      tabBody = `
        <div class="erp-card" style="max-width:740px;">
          <div class="erp-card-header">
            <h2 class="erp-card-title" style="font-size:17px;">Notification Preferences</h2>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Quality Control Alerts</div>
              <div style="font-size:12.5px;color:#8B95A1;">Notify immediately when a batch is flagged as Needs Review.</div>
            </div>
            <button type="button" class="toggle-switch ${s.notifications.qcAlerts ? 'on' : ''}" data-toggle-notif="qcAlerts" aria-pressed="${s.notifications.qcAlerts}"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Work Order Status Milestones</div>
              <div style="font-size:12.5px;color:#8B95A1;">Receive updates when work orders finish printing or dispatch.</div>
            </div>
            <button type="button" class="toggle-switch ${s.notifications.orderUpdates ? 'on' : ''}" data-toggle-notif="orderUpdates" aria-pressed="${s.notifications.orderUpdates}"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Machine Maintenance &amp; Downtime Alerts</div>
              <div style="font-size:12.5px;color:#8B95A1;">Alert shift leads when a press enters inspection or service hold.</div>
            </div>
            <button type="button" class="toggle-switch ${s.notifications.machineDowntime ? 'on' : ''}" data-toggle-notif="machineDowntime" aria-pressed="${s.notifications.machineDowntime}"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-size:14px;font-weight:500;color:#FFFFFF;">Daily Production Summary Digest</div>
              <div style="font-size:12.5px;color:#8B95A1;">Summary of shift output and defect percentage at end of day.</div>
            </div>
            <button type="button" class="toggle-switch ${s.notifications.dailyDigest ? 'on' : ''}" data-toggle-notif="dailyDigest" aria-pressed="${s.notifications.dailyDigest}"></button>
          </div>
        </div>
      `;
    } else {
      const billing = s.billingCycle || 'monthly';
      tabBody = `
        <div class="erp-card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
            <div>
              <h2 class="erp-card-title" style="font-size:17px;">Choose Your Plan</h2>
              <p style="font-size:13px;color:#8B95A1;margin-top:2px;">Current active demo tier: <strong style="color:#FFFFFF;">${e(s.plan)}</strong></p>
            </div>
            <div class="erp-tabs" style="margin-bottom:0;">
              <button type="button" class="erp-tab ${billing === 'monthly' ? 'active' : ''}" data-plan-billing="monthly">Monthly</button>
              <button type="button" class="erp-tab ${billing === 'yearly' ? 'active' : ''}" data-plan-billing="yearly">Yearly (Save 20%)</button>
            </div>
          </div>
          <div class="plans-grid">
            ${state.plans
              .map(function (p) {
                const price = billing === 'yearly' ? p.yearly : p.monthly;
                const isCurr = s.plan === p.name;
                return `
                  <div class="plan-card ${p.popular ? 'popular' : ''}">
                    ${p.popular ? '<span class="plan-badge">Most Popular</span>' : ''}
                    <div>
                      <h4 style="font-size:16px;font-weight:700;color:#FFFFFF;">${e(p.name)}</h4>
                      <p style="font-size:12px;color:#9CA3AF;margin-top:4px;min-height:34px;">${e(p.desc)}</p>
                    </div>
                    <div style="margin:4px 0 8px;">
                      <span style="font-size:24px;font-weight:700;color:#FFFFFF;">${e(price)}</span>
                      ${price === 'Custom Pricing' ? '' : '<span style="font-size:12px;color:#9CA3AF;"> / month</span>'}
                    </div>
                    <ul class="plan-features">
                      ${p.features.map(function (f) { return '<li><span style="color:#0B8BDC;">&#10003;</span> ' + e(f) + '</li>'; }).join('')}
                    </ul>
                    <button type="button" class="btn ${isCurr ? 'btn-secondary' : 'btn-primary'} btn-sm" style="margin-top:auto;" data-pick-plan="${e(p.name)}">
                      ${isCurr ? 'Current Plan' : e(p.cta)}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Settings</h1>
          <p class="page-subtitle">Configure company profile, user preferences, team permissions, and notifications.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-outline btn-sm" id="reset-demo-btn">Reset Demo Data</button>
        </div>
      </div>

      <div class="erp-tabs">
        <button type="button" class="erp-tab ${tab === 'company' ? 'active' : ''}" data-set-tab="company">Company Profile</button>
        <button type="button" class="erp-tab ${tab === 'profile' ? 'active' : ''}" data-set-tab="profile">User Profile</button>
        <button type="button" class="erp-tab ${tab === 'team' ? 'active' : ''}" data-set-tab="team">Team Settings</button>
        <button type="button" class="erp-tab ${tab === 'notifications' ? 'active' : ''}" data-set-tab="notifications">Notifications</button>
        <button type="button" class="erp-tab ${tab === 'plan' ? 'active' : ''}" data-set-tab="plan">Plan &amp; Billing</button>
      </div>

      ${tabBody}
    `;

    return PackMe.shell.render(state, content);
  }

  function bindSettings(root, state) {
    PackMe.shell.bind(root, state);

    root.querySelectorAll('[data-set-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ settingsTab: btn.getAttribute('data-set-tab') });
      });
    });

    const compForm = root.querySelector('#settings-company-form');
    if (compForm) {
      compForm.addEventListener('submit', function (e) {
        e.preventDefault();
        PackMe.store.updateCompanyDetails({
          name: compForm.name.value.trim(),
          industry: compForm.industry.value.trim(),
          productionType: compForm.productionType.value.trim(),
          location: compForm.location.value.trim(),
          size: compForm.size.value.trim()
        });
        PackMe.store.updateSettings({ defaultShiftHours: compForm.shiftHours.value.trim() });
        PackMe.modals.toast('Company profile saved locally', 'success');
      });
    }

    const userForm = root.querySelector('#settings-user-form');
    if (userForm) {
      userForm.addEventListener('submit', function (e) {
        e.preventDefault();
        PackMe.store.updateProfile({
          name: userForm.name.value.trim() || 'Jane Cooper',
          title: userForm.title.value.trim() || 'Supply Chain Mgr',
          email: userForm.email.value.trim(),
          phone: userForm.phone.value.trim()
        });
        PackMe.modals.toast('User profile updated', 'success');
      });
    }

    root.querySelectorAll('[data-toggle-setting]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-toggle-setting');
        PackMe.store.updateSettings({ [key]: !state.settings[key] });
      });
    });

    root.querySelectorAll('[data-toggle-team]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-toggle-team');
        const next = Object.assign({}, state.settings.teamDefaults, { [key]: !state.settings.teamDefaults[key] });
        PackMe.store.updateSettings({ teamDefaults: next });
      });
    });

    root.querySelectorAll('[data-toggle-notif]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-toggle-notif');
        const next = Object.assign({}, state.settings.notifications, { [key]: !state.settings.notifications[key] });
        PackMe.store.updateSettings({ notifications: next });
      });
    });

    root.querySelectorAll('[data-plan-billing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.updateSettings({ billingCycle: btn.getAttribute('data-plan-billing') });
      });
    });

    root.querySelectorAll('[data-pick-plan]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const plan = btn.getAttribute('data-pick-plan');
        PackMe.store.updateSettings({ plan: plan });
        PackMe.modals.toast('Switched prototype plan to ' + plan, 'success');
      });
    });

    const resetBtn = root.querySelector('#reset-demo-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        PackMe.modals.confirm(
          'Reset Demo Data',
          'Restore all sample packaging orders, QC logs, onboarding inputs, and team records back to defaults?',
          'Reset All',
          function () {
            PackMe.store.resetDemoData();
            PackMe.modals.toast('Demo data restored to defaults', 'success');
          }
        );
      });
    }
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.settings = {
    render: renderSettings,
    bind: bindSettings
  };
})(window);
