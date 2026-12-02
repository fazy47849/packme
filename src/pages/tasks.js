/* Task Management Page */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function priorityPill(p) {
    if (p === 'High') return 'red';
    if (p === 'Medium') return 'amber';
    return 'muted';
  }

  function openTaskModal(existingTask) {
    const state = PackMe.store.getState();
    const e = PackMe.modals.escapeHtml;
    const isEdit = Boolean(existingTask);
    const t = existingTask || {
      title: '',
      orderId: state.orders[0] ? state.orders[0].id : '#WO-1254',
      department: 'Production',
      assignee: state.teamMembers[0] ? state.teamMembers[0].name : 'Wade Warren',
      priority: 'Medium',
      dueDate: '2026-04-30',
      status: 'Pending'
    };

    const depts = ['Production', 'Offset Printing', 'Die Cutting', 'Finishing', 'Quality Control', 'Procurement', 'Dispatch'];
    const employees = state.teamMembers.map(function (m) { return m.name; });

    PackMe.modals.open({
      title: isEdit ? 'Edit Production Task' : 'Assign New Task',
      bodyHtml: `
        <form id="task-modal-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="field-group">
            <label class="field-label">Task Description</label>
            <input type="text" class="field-input" name="title" placeholder="e.g. Inspect lamination adhesive cure" value="${e(t.title)}" required />
          </div>
          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Order Reference</label>
              <div class="select-wrap">
                <select class="field-select" name="orderId">
                  ${state.orders
                    .map(function (o) {
                      return '<option value="' + e(o.id) + '" ' + (t.orderId === o.id ? 'selected' : '') + '>' + e(o.id + ' (' + o.client + ')') + '</option>';
                    })
                    .join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Department</label>
              <div class="select-wrap">
                <select class="field-select" name="department">
                  ${depts
                    .map(function (d) {
                      return '<option value="' + e(d) + '" ' + (t.department === d ? 'selected' : '') + '>' + e(d) + '</option>';
                    })
                    .join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Assigned Employee</label>
              <div class="select-wrap">
                <select class="field-select" name="assignee">
                  ${employees
                    .map(function (emp) {
                      return '<option value="' + e(emp) + '" ' + (t.assignee === emp ? 'selected' : '') + '>' + e(emp) + '</option>';
                    })
                    .join('')}
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Priority</label>
              <div class="select-wrap">
                <select class="field-select" name="priority">
                  <option value="High" ${t.priority === 'High' ? 'selected' : ''}>High</option>
                  <option value="Medium" ${t.priority === 'Medium' ? 'selected' : ''}>Medium</option>
                  <option value="Low" ${t.priority === 'Low' ? 'selected' : ''}>Low</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>

          <div class="onboarding-grid-2">
            <div class="field-group">
              <label class="field-label">Due Date</label>
              <input type="date" class="field-input" name="dueDate" value="${e(t.dueDate)}" required />
            </div>
            <div class="field-group">
              <label class="field-label">Task Status</label>
              <div class="select-wrap">
                <select class="field-select" name="status">
                  <option value="Pending" ${t.status === 'Pending' ? 'selected' : ''}>Pending</option>
                  <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                  <option value="Completed" ${t.status === 'Completed' ? 'selected' : ''}>Completed</option>
                </select>
                <span class="select-chevron">${PackMe.icons.ui.chevronDown}</span>
              </div>
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-modal-close="true">Cancel</button>
        <button type="button" class="btn btn-primary" id="save-task-btn">${isEdit ? 'Save Task' : 'Create Task'}</button>
      `,
      onMount: function (root, close) {
        const form = root.querySelector('#task-modal-form');
        root.querySelector('#save-task-btn').addEventListener('click', function () {
          const title = form.title.value.trim();
          if (!title) {
            PackMe.modals.toast('Please enter a task title.', 'error');
            return;
          }
          const payload = {
            title: title,
            orderId: form.orderId.value,
            department: form.department.value,
            assignee: form.assignee.value,
            priority: form.priority.value,
            dueDate: form.dueDate.value,
            status: form.status.value
          };
          if (isEdit) {
            PackMe.store.updateTask(existingTask.id, payload);
            PackMe.modals.toast('Updated task ' + existingTask.id, 'success');
          } else {
            PackMe.store.addTask(payload);
            PackMe.modals.toast('Created new task', 'success');
          }
          close();
        });
      }
    });
  }

  function renderTasks(state) {
    const e = PackMe.modals.escapeHtml;
    const tab = state.ui.tasksTab || 'All';
    const search = (state.ui.tasksSearch || '').trim().toLowerCase();

    const filtered = state.tasks.filter(function (t) {
      if (tab !== 'All' && t.status !== tab) return false;
      if (search) {
        return (
          t.title.toLowerCase().includes(search) ||
          t.assignee.toLowerCase().includes(search) ||
          t.orderId.toLowerCase().includes(search)
        );
      }
      return true;
    });

    const pendingCnt = state.tasks.filter(function (t) { return t.status === 'Pending'; }).length;
    const activeCnt = state.tasks.filter(function (t) { return t.status === 'In Progress'; }).length;
    const doneCnt = state.tasks.filter(function (t) { return t.status === 'Completed'; }).length;

    const rowsHtml = filtered
      .map(function (t) {
        return `
          <tr>
            <td>
              <div style="font-weight:600;color:#FFFFFF;">${e(t.title)}</div>
              <div style="font-size:12px;color:#8B95A1;">${e(t.id)} • Order ${e(t.orderId)}</div>
            </td>
            <td>${e(t.department)}</td>
            <td>${e(t.assignee)}</td>
            <td><span class="status-pill ${priorityPill(t.priority)}">${e(t.priority)}</span></td>
            <td>${e(t.dueDate)}</td>
            <td>
              <select class="filter-select" style="height:32px;font-size:12.5px;" data-task-status="${e(t.id)}">
                <option value="Pending" ${t.status === 'Pending' ? 'selected' : ''}>Pending</option>
                <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option value="Completed" ${t.status === 'Completed' ? 'selected' : ''}>Completed</option>
              </select>
            </td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-icon" data-edit-task="${e(t.id)}" aria-label="Edit task">${PackMe.icons.ui.pencil}</button>
                <button type="button" class="btn-icon" data-del-task="${e(t.id)}" aria-label="Delete task">${PackMe.icons.ui.trash}</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const content = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Task Management</h1>
          <p class="page-subtitle">Assign floor tasks across departments, track due dates, and update shift priorities.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="add-task-btn">
            ${PackMe.icons.ui.plus}
            <span>Add Task</span>
          </button>
        </div>
      </div>

      <div class="erp-stats-row">
        <div class="erp-stat-card"><div class="erp-stat-label">Total Tasks</div><div class="erp-stat-value">${state.tasks.length}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Pending</div><div class="erp-stat-value">${pendingCnt}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">In Progress</div><div class="erp-stat-value">${activeCnt}</div></div>
        <div class="erp-stat-card"><div class="erp-stat-label">Completed</div><div class="erp-stat-value">${doneCnt}</div></div>
      </div>

      <div class="erp-card">
        <div class="erp-toolbar">
          <div class="erp-tabs" style="margin-bottom:0;">
            ${['All', 'Pending', 'In Progress', 'Completed']
              .map(function (st) {
                return '<button type="button" class="erp-tab ' + (tab === st ? 'active' : '') + '" data-task-tab="' + st + '">' + st + '</button>';
              })
              .join('')}
          </div>
          <div class="search-inline">
            ${PackMe.icons.ui.search}
            <input type="search" id="tasks-search-input" placeholder="Search task, assignee, or order..." value="${e(state.ui.tasksSearch || '')}" />
          </div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Task &amp; Order Ref</th>
                <th>Department</th>
                <th>Assigned Employee</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="7" class="empty-state">No tasks match the current filter.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    return PackMe.shell.render(state, content);
  }

  function bindTasks(root, state) {
    PackMe.shell.bind(root, state);

    root.querySelectorAll('[data-task-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ tasksTab: btn.getAttribute('data-task-tab') });
      });
    });

    const searchInput = root.querySelector('#tasks-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const pos = searchInput.selectionStart;
        PackMe.store.setUi({ tasksSearch: searchInput.value });
        const fresh = document.getElementById('tasks-search-input');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    const addBtn = root.querySelector('#add-task-btn');
    if (addBtn) addBtn.addEventListener('click', function () { openTaskModal(null); });

    root.querySelectorAll('[data-task-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        const id = sel.getAttribute('data-task-status');
        PackMe.store.updateTask(id, { status: sel.value });
        PackMe.modals.toast('Task ' + id + ' marked ' + sel.value, 'success');
      });
    });

    root.querySelectorAll('[data-edit-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const t = state.tasks.find(function (item) { return item.id === btn.getAttribute('data-edit-task'); });
        if (t) openTaskModal(t);
      });
    });

    root.querySelectorAll('[data-del-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-task');
        PackMe.modals.confirm('Delete Task', 'Remove task ' + id + ' from the shift queue?', 'Delete', function () {
          PackMe.store.deleteTask(id);
          PackMe.modals.toast('Task ' + id + ' deleted');
        });
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.tasks = {
    render: renderTasks,
    bind: bindTasks
  };
})(window);
