/* Team Management Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  const DEPARTMENTS = ['Production', 'Quality Control', 'Offset Printing', 'Die Cutting', 'Finishing', 'Procurement', 'Dispatch', 'Operations'];
  const ROLES = ['Admin', 'Manager', 'Supervisor', 'Operator', 'QC Inspector', 'Viewer'];
  const STATUSES = ['Active', 'On Shift', 'Away'];

  function statusClass(s) {
    if (s === 'Active' || s === 'On Shift') return 'green';
    return 'amber';
  }

  function openTeamMemberModal(existing) {
    const e = PackMe.modals.escapeHtml;
    const isEdit = Boolean(existing);
    const m = existing || { name: '', email: '', department: 'Production', role: 'Operator', status: 'Active' };

    PackMe.modals.open({
      title: isEdit ? 'Edit Team Member' : 'Add Team Member',
      bodyHtml: `
        <form id="team-member-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Employee Name</label>
              <input type="text" class="field-input" name="name" placeholder="Full name" value="${e(m.name)}" required />
            </div>
            <div class="field-group">
              <label class="field-label">Work Email</label>
              <input type="email" class="field-input" name="email" placeholder="name@company.com" value="${e(m.email)}" required />
            </div>
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Department</label>
              <div class="select-wrap">
                <select class="field-select" name="department">
                  ${DEPARTMENTS.map(function (d) { return '<option value="' + e(d) + '" ' + (m.department === d ? 'selected' : '') + '>' + e(d) + '</option>'; }).join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Assigned Role</label>
              <div class="select-wrap">
                <select class="field-select" name="role">
                  ${ROLES.map(function (r) { return '<option value="' + e(r) + '" ' + (m.role === r ? 'selected' : '') + '>' + e(r) + '</option>'; }).join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">Work Status</label>
            <div class="select-wrap">
              <select class="field-select" name="status">
                ${STATUSES.map(function (s) { return '<option value="' + e(s) + '" ' + (m.status === s ? 'selected' : '') + '>' + e(s) + '</option>'; }).join('')}
              </select>
              <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-primary" id="save-member-btn">${isEdit ? 'Save Changes' : 'Add Member'}</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#team-member-form');
        root.querySelector('#save-member-btn').addEventListener('click', function () {
          const name = form.name.value.trim();
          const email = form.email.value.trim();
          if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            PackMe.modals.toast('Please enter a valid employee name and email.', 'error');
            return;
          }
          const payload = {
            name: name,
            email: email,
            department: form.department.value,
            role: form.role.value,
            status: form.status.value
          };
          if (isEdit) {
            PackMe.store.updateTeamMember(existing.id, payload);
            PackMe.modals.toast('Updated ' + name, 'success');
          } else {
            PackMe.store.addTeamMember(payload);
            PackMe.modals.toast('Added ' + name + ' to team', 'success');
          }
          close();
        });
      }
    });
  }

  function renderTeam(state) {
    const e = PackMe.modals.escapeHtml;
    const deptFilter = state.ui.teamDeptFilter || 'All';
    const search = (state.ui.teamSearch || '').trim().toLowerCase();

    const filtered = state.teamMembers.filter(function (m) {
      if (deptFilter !== 'All' && m.department !== deptFilter) return false;
      if (search) {
        return (
          m.name.toLowerCase().includes(search) ||
          m.email.toLowerCase().includes(search) ||
          m.role.toLowerCase().includes(search)
        );
      }
      return true;
    });

    const onShiftCount = state.teamMembers.filter(function (m) { return m.status === 'On Shift' || m.status === 'Active'; }).length;
    const qcCount = state.teamMembers.filter(function (m) { return m.department === 'Quality Control'; }).length;

    const rowsHtml = filtered
      .map(function (m) {
        const initials = m.name
          .split(' ')
          .map(function (p) { return p[0] || ''; })
          .join('')
          .slice(0, 2)
          .toUpperCase();
        return `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:12px;">
                <span style="width:34px;height:34px;border-radius:50%;background:#122029;border:1px solid #215B88;color:#4DA8FF;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">${e(initials)}</span>
                <div>
                  <div style="font-weight:600;color:#FFFFFF;">${e(m.name)}</div>
                  <div style="font-size:12px;color:#8B95A1;">${e(m.email)}</div>
                </div>
              </div>
            </td>
            <td>${e(m.department)}</td>
            <td><span class="invited-role-pill">${e(m.role)}</span></td>
            <td>
              <select class="filter-select" style="height:32px;font-size:12.5px;" data-member-status="${e(m.id)}">
                ${STATUSES.map(function (s) { return '<option value="' + s + '" ' + (m.status === s ? 'selected' : '') + '>' + s + '</option>'; }).join('')}
              </select>
            </td>
            <td><span class="status-pill ${statusClass(m.status)}">${e(m.status)}</span></td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-icon" data-edit-member="${e(m.id)}" aria-label="Edit member">${PackMe.icons.ui.pencil}</button>
                <button type="button" class="btn-icon" data-del-member="${e(m.id)}" aria-label="Remove member">${PackMe.icons.ui.trash}</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Team Management</h1>
          <p class="page-subtitle">Manage plant supervisors, shift operators, and quality control staff.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-team-member-btn">
            ${PackMe.icons.ui.plus}
            <span>Add Team Member</span>
          </button>
        </div>
      </div>

      <div class="erp-stats-row">
        <div class="erp-stat-card"><div class="erp-stat-label">Total Staff</div><div class="erp-stat-value">${state.teamMembers.length}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Active / On Shift</div><div class="erp-stat-value text-green">${onShiftCount}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">QC Personnel</div><div class="erp-stat-value">${qcCount}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Departments</div><div class="erp-stat-value">${new Set(state.teamMembers.map(function (m) { return m.department; })).size}</div></div>
      </div>

      <div class="erp-card">
        <div class="erp-toolbar">
          <div class="toolbar-left">
            <div class="search-inline">
              ${PackMe.icons.ui.search}
              <input type="search" id="team-search-input" placeholder="Search name, email, or role..." value="${e(state.ui.teamSearch || '')}" />
            </div>
            <select id="team-dept-filter" class="filter-select" aria-label="Filter by department">
              <option value="All" ${deptFilter === 'All' ? 'selected' : ''}>All Departments</option>
              ${DEPARTMENTS.map(function (d) { return '<option value="' + e(d) + '" ' + (deptFilter === d ? 'selected' : '') + '>' + e(d) + '</option>'; }).join('')}
            </select>
          </div>
          <span style="font-size:13px;color:#8B95A1;">${filtered.length} member(s)</span>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Assigned Role</th>
                <th>Shift Status</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="6" class="empty-state">No employees match your filter.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    return PackMe.shell.render(state, content);
  }

  function bindTeam(root, state) {
    PackMe.shell.bind(root, state);

    const searchInput = root.querySelector('#team-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const pos = searchInput.selectionStart;
        PackMe.store.setUi({ teamSearch: searchInput.value });
        const fresh = document.getElementById('team-search-input');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    const deptSel = root.querySelector('#team-dept-filter');
    if (deptSel) {
      deptSel.addEventListener('change', function () {
        PackMe.store.setUi({ teamDeptFilter: deptSel.value });
      });
    }

    const addBtn = root.querySelector('#add-team-member-btn');
    if (addBtn) addBtn.addEventListener('click', function () { openTeamMemberModal(null); });

    root.querySelectorAll('[data-member-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        PackMe.store.updateTeamMember(sel.getAttribute('data-member-status'), { status: sel.value });
        PackMe.modals.toast('Updated shift status', 'success');
      });
    });

    root.querySelectorAll('[data-edit-member]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const m = state.teamMembers.find(function (t) { return t.id === btn.getAttribute('data-edit-member'); });
        if (m) openTeamMemberModal(m);
      });
    });

    root.querySelectorAll('[data-del-member]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-member');
        const m = state.teamMembers.find(function (t) { return t.id === id; });
        PackMe.modals.confirm('Remove Team Member', 'Remove ' + (m ? m.name : 'employee') + ' from the workspace?', 'Remove', function () {
          PackMe.store.deleteTeamMember(id);
          PackMe.modals.toast('Team member removed');
        });
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.team = {
    render: renderTeam,
    bind: bindTeam
  };
})(window);
