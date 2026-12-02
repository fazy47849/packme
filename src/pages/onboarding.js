/* Screens 2–4: Onboarding Flow (User Role, Company Details, Invite Your Team) */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  const ROLE_ROWS = [
    ['Sales Manager', 'Admin'],
    ['Marketing Manager', 'Data Analyst'],
    ['Customer Support', 'Others']
  ];

  const INDUSTRIES = [
    'Corrugated & Cardboard Packaging',
    'Folding Cartons & Commercial Print',
    'Flexible Pouches & Labels',
    'Food & Beverage Packaging',
    'Pharmaceutical & Healthcare Packaging',
    'E-Commerce & Industrial Packaging'
  ];

  const COMPANY_SIZES = [
    '1–10 employees',
    '11–50 employees',
    '51–200 employees',
    '201–500 employees',
    '500+ employees'
  ];

  const PRODUCTION_TYPES = [
    'Offset & Flexo Printing',
    'Corrugation & Die-Cutting',
    'Folding, Gluing & Finishing',
    'Flexible Film & Pouch Converting',
    'Full-Cycle Packaging Manufacturing'
  ];

  const LOCATIONS = [
    'Chicago, IL (Midwest Hub)',
    'Los Angeles, CA (West Coast Plant)',
    'Newark, NJ (East Coast Facility)',
    'Bengaluru, India (Packaging Tech Park)',
    'Mumbai, India (Industrial Estate)',
    'Manchester, UK (Northern Plant)',
    'Frankfurt, Germany (EU Fulfillment)'
  ];

  const DEPARTMENTS = [
    'Production',
    'Quality Control',
    'Offset Printing',
    'Die Cutting',
    'Finishing',
    'Procurement',
    'Dispatch',
    'Operations'
  ];

  const ACCESS_ROLES = ['Admin', 'Manager', 'Supervisor', 'Operator', 'QC Inspector', 'Viewer'];

  // Local transient state for Step 3 draft inputs & Step 2 validation errors
  let step2Errors = {};
  let step3Draft = { name: '', email: '', department: '', role: '' };
  let step3Error = '';
  let editingMemberId = null;

  function renderStep1(state) {
    const selected = state.onboarding.selectedRole || 'Marketing Manager';
    const rowsHtml = ROLE_ROWS.map(function (pair) {
      const chips = pair
        .map(function (roleName) {
          const isSelected = selected === roleName;
          return `
            <button type="button" class="role-option ${isSelected ? 'selected' : ''}" data-role-select="${PackMe.modals.escapeHtml(roleName)}" aria-pressed="${isSelected}">
              <span class="role-icon-badge">${PackMe.icons.role[roleName] || ''}</span>
              <span>${PackMe.modals.escapeHtml(roleName)}</span>
            </button>
          `;
        })
        .join('');
      return `<div class="role-row">${chips}</div>`;
    }).join('');

    return `
      <div class="onboarding-left">
        <div class="onboarding-step-label">Step 1/3</div>
        <h1 class="onboarding-title">User role</h1>
        <p class="onboarding-subtitle">Define your role within the organization to access the right tools.</p>

        <div class="role-rows" role="radiogroup" aria-label="Select your user role">
          ${rowsHtml}
        </div>

        <div class="onboarding-nav nav-step-1">
          <button type="button" class="btn-back-square" id="ob-back-btn" aria-label="Back to Welcome screen">
            ${PackMe.icons.ui.arrowLeft}
          </button>
          <button type="button" class="btn-continue-wide" id="ob-continue-btn">Continue</button>
        </div>
      </div>

      <div class="onboarding-right">
        ${PackMe.icons.illustrations.role}
      </div>
    `;
  }

  function renderSelectOptions(list, currentVal, placeholder) {
    const opts = [`<option value="">${PackMe.modals.escapeHtml(placeholder)}</option>`].concat(
      list.map(function (item) {
        const sel = item === currentVal ? 'selected' : '';
        return `<option value="${PackMe.modals.escapeHtml(item)}" ${sel}>${PackMe.modals.escapeHtml(item)}</option>`;
      })
    );
    return opts.join('');
  }

  function renderStep2(state) {
    const c = state.onboarding.company;

    return `
      <div class="onboarding-left">
        <div class="onboarding-step-label">Step 2/3</div>
        <h1 class="onboarding-title">About your company</h1>
        <p class="onboarding-subtitle">Let’s personalize your workspace to match your company’s production needs.</p>

        <form class="onboarding-form" id="ob-company-form" novalidate>
          <div class="field-group">
            <label class="field-label" for="ob-company-name">Company Name</label>
            <input
              id="ob-company-name"
              type="text"
              class="field-input ${step2Errors.name ? 'is-invalid' : ''}"
              placeholder="Enter your company name"
              value="${PackMe.modals.escapeHtml(c.name)}"
            />
            ${step2Errors.name ? `<span class="field-error">${PackMe.modals.escapeHtml(step2Errors.name)}</span>` : ''}
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label" for="ob-industry">Industry</label>
              <div class="select-wrap">
                <select id="ob-industry" class="field-select ${!c.industry ? 'is-placeholder' : ''} ${step2Errors.industry ? 'is-invalid' : ''}">
                  ${renderSelectOptions(INDUSTRIES, c.industry, 'Select Industry')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
              ${step2Errors.industry ? `<span class="field-error">${PackMe.modals.escapeHtml(step2Errors.industry)}</span>` : ''}
            </div>

            <div class="field-group">
              <label class="field-label" for="ob-size">Company Size</label>
              <div class="select-wrap">
                <select id="ob-size" class="field-select ${!c.size ? 'is-placeholder' : ''} ${step2Errors.size ? 'is-invalid' : ''}">
                  ${renderSelectOptions(COMPANY_SIZES, c.size, 'Select Company size')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
              ${step2Errors.size ? `<span class="field-error">${PackMe.modals.escapeHtml(step2Errors.size)}</span>` : ''}
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label" for="ob-prod-type">Production Type</label>
              <div class="select-wrap">
                <select id="ob-prod-type" class="field-select ${!c.productionType ? 'is-placeholder' : ''} ${step2Errors.productionType ? 'is-invalid' : ''}">
                  ${renderSelectOptions(PRODUCTION_TYPES, c.productionType, 'Select production type')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
              ${step2Errors.productionType ? `<span class="field-error">${PackMe.modals.escapeHtml(step2Errors.productionType)}</span>` : ''}
            </div>

            <div class="field-group">
              <label class="field-label" for="ob-location">Company Location</label>
              <div class="select-wrap">
                <select id="ob-location" class="field-select ${!c.location ? 'is-placeholder' : ''} ${step2Errors.location ? 'is-invalid' : ''}">
                  ${renderSelectOptions(LOCATIONS, c.location, 'Enter Company location')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
              ${step2Errors.location ? `<span class="field-error">${PackMe.modals.escapeHtml(step2Errors.location)}</span>` : ''}
            </div>
          </div>

          <div class="onboarding-nav">
            <button type="button" class="btn-back-square" id="ob-back-btn" aria-label="Back to User role">
              ${PackMe.icons.ui.arrowLeft}
            </button>
            <button type="submit" class="btn-continue-wide" id="ob-continue-btn">Continue</button>
          </div>
        </form>
      </div>

      <div class="onboarding-right">
        ${PackMe.icons.illustrations.company}
      </div>
    `;
  }

  function renderStep3(state) {
    const members = state.onboarding.invitedMembers || [];
    const listHtml = members
      .map(function (m) {
        return `
          <div class="invited-row">
            <div>
              <div class="invited-name">${PackMe.modals.escapeHtml(m.name)}</div>
              <div class="invited-email">${PackMe.modals.escapeHtml(m.email)}</div>
            </div>
            <div class="invited-dept">${PackMe.modals.escapeHtml(m.department)}</div>
            <div><span class="invited-role-pill">${PackMe.modals.escapeHtml(m.role)}</span></div>
            <div class="invited-actions">
              <button type="button" class="btn-icon" data-edit-invite="${PackMe.modals.escapeHtml(m.id)}" aria-label="Edit ${PackMe.modals.escapeHtml(m.name)}">
                ${PackMe.icons.ui.pencil}
              </button>
              <button type="button" class="btn-icon" data-remove-invite="${PackMe.modals.escapeHtml(m.id)}" aria-label="Remove ${PackMe.modals.escapeHtml(m.name)}">
                ${PackMe.icons.ui.trash}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="onboarding-left">
        <div class="onboarding-step-label">Step 3/3</div>
        <h1 class="onboarding-title">Invite your team</h1>
        <p class="onboarding-subtitle">Invite your teammates and assign their roles to help everyone collaborate efficiently.</p>

        <div class="onboarding-form">
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label" for="ob-emp-name">Employee Name</label>
              <input id="ob-emp-name" type="text" class="field-input" placeholder="Enter name" value="${PackMe.modals.escapeHtml(step3Draft.name)}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="ob-emp-email">Work Email</label>
              <input id="ob-emp-email" type="email" class="field-input" placeholder="Enter email address" value="${PackMe.modals.escapeHtml(step3Draft.email)}" />
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label" for="ob-emp-dept">Department</label>
              <div class="select-wrap">
                <select id="ob-emp-dept" class="field-select ${!step3Draft.department ? 'is-placeholder' : ''}">
                  ${renderSelectOptions(DEPARTMENTS, step3Draft.department, 'Select department')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label" for="ob-emp-role">Access Role</label>
              <div class="select-wrap">
                <select id="ob-emp-role" class="field-select ${!step3Draft.role ? 'is-placeholder' : ''}">
                  ${renderSelectOptions(ACCESS_ROLES, step3Draft.role, 'Select access role')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>
        </div>

        ${step3Error ? `<div class="onboarding-validation-banner">${PackMe.modals.escapeHtml(step3Error)}</div>` : ''}

        <div class="invited-section">
          <div class="invited-heading">Invited Team members (${members.length})</div>
          <div class="invited-list">
            ${
              members.length
                ? listHtml
                : '<div style="padding:14px;border:1px dashed rgba(255,255,255,0.2);border-radius:10px;color:#8B95A1;font-size:13px;">No teammates invited yet. Enter details above and click Add Another Team Member, or Skip.</div>'
            }
          </div>

          <button type="button" class="btn-add-member-link" id="ob-add-member-btn">
            ${PackMe.icons.ui.plus}
            <span>${editingMemberId ? 'Save Team Member Update' : 'Add Another Team Member'}</span>
          </button>
        </div>

        <div class="onboarding-nav nav-step-3">
          <button type="button" class="btn-back-square" id="ob-back-btn" aria-label="Back to Company details">
            ${PackMe.icons.ui.arrowLeft}
          </button>
          <button type="button" class="btn-continue-wide" id="ob-complete-btn">Complete Setup</button>
          <button type="button" class="btn-skip-link" id="ob-skip-btn">Skip</button>
        </div>
      </div>

      <div class="onboarding-right">
        ${PackMe.icons.illustrations.team}
      </div>
    `;
  }

  function showSetupConfirmation(state) {
    const c = state.onboarding.company;
    const count = state.onboarding.invitedMembers.length;
    PackMe.modals.open({
      title: 'Workspace Setup Complete',
      bodyHtml: `
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
          <div style="width:44px;height:44px;border-radius:50%;background:rgba(25,167,57,0.18);border:1px solid rgba(25,167,57,0.45);color:#4ADE80;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            ${PackMe.icons.ui.check}
          </div>
          <div>
            <div style="font-size:16px;font-weight:600;color:#FFFFFF;">Your PackMe ERP workspace is ready</div>
            <div style="font-size:13px;color:#9CA3AF;margin-top:2px;">Local demo state has been configured with your production settings.</div>
          </div>
        </div>
        <div class="setup-confirm-summary">
          <div class="setup-summary-row"><span>Your Role</span><span>${PackMe.modals.escapeHtml(state.onboarding.selectedRole)}</span></div>
          <div class="setup-summary-row"><span>Company</span><span>${PackMe.modals.escapeHtml(c.name || 'PackMe Manufacturing Demo')}</span></div>
          <div class="setup-summary-row"><span>Industry</span><span>${PackMe.modals.escapeHtml(c.industry || 'Corrugated & Cardboard Packaging')}</span></div>
          <div class="setup-summary-row"><span>Production Focus</span><span>${PackMe.modals.escapeHtml(c.productionType || 'Full-Cycle Packaging Manufacturing')}</span></div>
          <div class="setup-summary-row"><span>Team Invitations</span><span>${count} member(s) queued</span></div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-primary" id="launch-erp-btn">Go to Dashboard Overview</button>
      `,
      onMount: function (root, close) {
        const btn = root.querySelector('#launch-erp-btn');
        if (btn) {
          btn.addEventListener('click', function () {
            close();
            PackMe.store.navigate('overview');
          });
        }
      }
    });
  }

  function renderOnboarding(state) {
    const step = state.onboarding.currentStep || 1;
    let body = '';
    if (step === 1) body = renderStep1(state);
    else if (step === 2) body = renderStep2(state);
    else body = renderStep3(state);

    return `
      <main class="onboarding-page">
        <div class="onboarding-container">
          ${body}
        </div>
      </main>
    `;
  }

  function bindOnboarding(root, state) {
    const step = state.onboarding.currentStep || 1;

    if (step === 1) {
      root.querySelectorAll('[data-role-select]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          PackMe.store.updateOnboarding({ selectedRole: btn.getAttribute('data-role-select') });
        });
      });
      const backBtn = root.querySelector('#ob-back-btn');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          PackMe.store.navigate('welcome');
        });
      }
      const contBtn = root.querySelector('#ob-continue-btn');
      if (contBtn) {
        contBtn.addEventListener('click', function () {
          PackMe.store.setOnboardingStep(2);
        });
      }
      return;
    }

    if (step === 2) {
      const nameInput = root.querySelector('#ob-company-name');
      const indSel = root.querySelector('#ob-industry');
      const sizeSel = root.querySelector('#ob-size');
      const prodSel = root.querySelector('#ob-prod-type');
      const locSel = root.querySelector('#ob-location');

      function syncField(el, key) {
        if (!el) return;
        el.addEventListener('change', function () {
          const hadError = Boolean(step2Errors[key]);
          delete step2Errors[key];
          el.classList.toggle('is-placeholder', !el.value);
          PackMe.store.updateCompanyDetails({ [key]: el.value }, !hadError);
        });
      }
      if (nameInput) {
        nameInput.addEventListener('input', function () {
          const hadError = Boolean(step2Errors.name);
          delete step2Errors.name;
          if (hadError) {
            nameInput.classList.remove('is-invalid');
            const errEl = nameInput.parentElement && nameInput.parentElement.querySelector('.field-error');
            if (errEl) errEl.textContent = '';
          }
          PackMe.store.updateCompanyDetails({ name: nameInput.value }, true);
        });
      }
      syncField(indSel, 'industry');
      syncField(sizeSel, 'size');
      syncField(prodSel, 'productionType');
      syncField(locSel, 'location');

      const backBtn = root.querySelector('#ob-back-btn');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          step2Errors = {};
          PackMe.store.setOnboardingStep(1);
        });
      }

      const form = root.querySelector('#ob-company-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          const c = PackMe.store.getState().onboarding.company;
          const errs = {};
          if (!c.name || !c.name.trim()) errs.name = 'Company name is required';
          if (!c.industry) errs.industry = 'Select an industry';
          if (!c.size) errs.size = 'Select company size';
          if (!c.productionType) errs.productionType = 'Select production type';
          if (!c.location) errs.location = 'Select company location';

          if (Object.keys(errs).length > 0) {
            step2Errors = errs;
            PackMe.store.setOnboardingStep(2);
            return;
          }
          step2Errors = {};
          PackMe.store.setOnboardingStep(3);
        });
      }
      return;
    }

    // Step 3 bindings
    const empName = root.querySelector('#ob-emp-name');
    const empEmail = root.querySelector('#ob-emp-email');
    const empDept = root.querySelector('#ob-emp-dept');
    const empRole = root.querySelector('#ob-emp-role');

    function bindDraft(el, key) {
      if (!el) return;
      el.addEventListener('input', function () {
        step3Draft[key] = el.value;
        step3Error = '';
      });
      el.addEventListener('change', function () {
        step3Draft[key] = el.value;
        el.classList.toggle('is-placeholder', !el.value);
        step3Error = '';
      });
    }
    bindDraft(empName, 'name');
    bindDraft(empEmail, 'email');
    bindDraft(empDept, 'department');
    bindDraft(empRole, 'role');

    const addBtn = root.querySelector('#ob-add-member-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        const name = (step3Draft.name || '').trim();
        const email = (step3Draft.email || '').trim();
        const department = step3Draft.department;
        const role = step3Draft.role;
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailOk || !department || !role) {
          step3Error = !name
            ? 'Please enter the employee name.'
            : !emailOk
              ? 'Please enter a valid work email address.'
              : !department
                ? 'Please select a department.'
                : 'Please select an access role.';
          PackMe.store.setOnboardingStep(3);
          return;
        }

        if (editingMemberId) {
          PackMe.store.updateInvitedMember(editingMemberId, {
            name: name,
            email: email,
            department: department,
            role: role
          });
          PackMe.modals.toast('Updated team member ' + name, 'success');
          editingMemberId = null;
        } else {
          PackMe.store.addInvitedMember({
            name: name,
            email: email,
            department: department,
            role: role
          });
          PackMe.modals.toast('Added ' + name + ' to invite list', 'success');
        }
        step3Draft = { name: '', email: '', department: '', role: '' };
        step3Error = '';
        PackMe.store.setOnboardingStep(3);
      });
    }

    root.querySelectorAll('[data-edit-invite]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-edit-invite');
        const m = state.onboarding.invitedMembers.find(function (item) { return item.id === id; });
        if (m) {
          editingMemberId = id;
          step3Draft = { name: m.name, email: m.email, department: m.department, role: m.role };
          step3Error = '';
          PackMe.store.setOnboardingStep(3);
        }
      });
    });

    root.querySelectorAll('[data-remove-invite]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-remove-invite');
        if (editingMemberId === id) {
          editingMemberId = null;
          step3Draft = { name: '', email: '', department: '', role: '' };
        }
        PackMe.store.removeInvitedMember(id);
        PackMe.modals.toast('Removed team member from invite list');
      });
    });

    const backBtn = root.querySelector('#ob-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        step3Error = '';
        PackMe.store.setOnboardingStep(2);
      });
    }

    const completeBtn = root.querySelector('#ob-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', function () {
        // If the user filled out a valid teammate in the form without clicking "+ Add", save them automatically
        const name = (step3Draft.name || '').trim();
        const email = (step3Draft.email || '').trim();
        if (name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && step3Draft.department && step3Draft.role) {
          if (editingMemberId) {
            PackMe.store.updateInvitedMember(editingMemberId, step3Draft);
            editingMemberId = null;
          } else {
            PackMe.store.addInvitedMember(step3Draft);
          }
          step3Draft = { name: '', email: '', department: '', role: '' };
        }
        PackMe.store.completeOnboarding();
        showSetupConfirmation(PackMe.store.getState());
      });
    }

    const skipBtn = root.querySelector('#ob-skip-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        PackMe.store.completeOnboarding();
        PackMe.modals.toast('Team invitation skipped. Welcome to PackMe ERP!', 'success');
        PackMe.store.navigate('overview');
      });
    }
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.onboarding = {
    render: renderOnboarding,
    bind: bindOnboarding
  };
})(window);
