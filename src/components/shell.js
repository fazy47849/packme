/* Persistent ERP Header & Sidebar App Shell — Exact Match to dashboard.jpg */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: 'overview' },
    { id: 'welcome', label: 'Home', icon: 'home' },
    { id: 'production', label: 'Production', icon: 'production' },
    { id: 'inventory', label: 'Inventory', icon: 'inventory' },
    { id: 'orders', label: 'Orders', icon: 'orders' },
    { id: 'tasks', label: 'Task Management', icon: 'tasks' },
    { id: 'quality', label: 'Quality Control', icon: 'quality' },
    { id: 'team', label: 'Team Management', icon: 'team' },
    { id: 'machines', label: 'Machines', icon: 'machines' },
    { id: 'suppliers', label: 'Suppliers', icon: 'suppliers' },
    { id: 'reports', label: 'Reports', icon: 'reports' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  function buildSearchMatches(state, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];
    const results = [];

    state.orders.forEach(function (o) {
      if (o.id.toLowerCase().includes(q) || o.client.toLowerCase().includes(q) || o.packagingType.toLowerCase().includes(q)) {
        results.push({ title: o.id + ' — ' + o.client, meta: 'Order • ' + o.status, route: 'orders' });
      }
    });
    state.tasks.forEach(function (t) {
      if (t.title.toLowerCase().includes(q) || t.assignee.toLowerCase().includes(q)) {
        results.push({ title: t.title, meta: 'Task • ' + t.assignee, route: 'tasks' });
      }
    });
    state.qualityChecks.forEach(function (qc) {
      if (qc.id.toLowerCase().includes(q) || qc.product.toLowerCase().includes(q) || qc.orderId.toLowerCase().includes(q)) {
        results.push({ title: qc.id + ' (' + qc.orderId + ')', meta: 'QC • ' + qc.status, route: 'quality' });
      }
    });
    state.teamMembers.forEach(function (m) {
      if (m.name.toLowerCase().includes(q) || m.department.toLowerCase().includes(q)) {
        results.push({ title: m.name, meta: 'Team • ' + m.department, route: 'team' });
      }
    });

    return results.slice(0, 6);
  }

  function renderShell(state, contentHtml) {
    const unreadCount = state.notifications.filter(function (n) { return n.unread; }).length;
    const searchResults = buildSearchMatches(state, state.ui.searchQuery);
    const navHtml = NAV_ITEMS.map(function (item) {
      const isActive = state.route === item.id;
      return `
        <button type="button" class="erp-nav-item ${isActive ? 'active' : ''}" data-shell-route="${item.id}" aria-current="${isActive ? 'page' : 'false'}">
          ${PackMe.icons.nav[item.icon] || ''}
          <span>${PackMe.modals.escapeHtml(item.label)}</span>
        </button>
      `;
    }).join('');

    const notifsHtml = state.notifications
      .map(function (n) {
        return `
          <div class="notif-item ${n.unread ? 'unread' : ''}" data-notif-id="${PackMe.modals.escapeHtml(n.id)}" data-notif-route="${PackMe.modals.escapeHtml(n.targetPage)}">
            <span style="width:8px;height:8px;border-radius:50%;background:${n.unread ? '#0B8BDC' : '#4B5563'};margin-top:6px;flex-shrink:0;"></span>
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;color:#FFFFFF;">${PackMe.modals.escapeHtml(n.title)}</div>
              <div style="font-size:12px;color:#9CA3AF;margin-top:2px;">${PackMe.modals.escapeHtml(n.detail)}</div>
              <div style="font-size:11px;color:#6B7280;margin-top:4px;">${PackMe.modals.escapeHtml(n.time)}</div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="erp-shell">
        <header class="erp-header">
          <div style="display:flex;align-items:center;">
            <button type="button" class="erp-mobile-menu-btn" id="erp-mobile-menu-btn" aria-label="Toggle navigation menu">
              ${PackMe.icons.ui.menu}
            </button>
            <a href="#overview" class="erp-header-brand" data-shell-route="overview">
              ${PackMe.icons.logo('dark')}
            </a>
          </div>

          <div class="erp-header-actions">
            <div class="global-search-wrap">
              <div class="global-search-box">
                <span style="color:#9CA3AF;display:inline-flex;">${PackMe.icons.ui.search}</span>
                <input
                  type="search"
                  id="global-erp-search"
                  class="global-search-input"
                  placeholder="Search anything..."
                  value="${PackMe.modals.escapeHtml(state.ui.searchQuery)}"
                  aria-label="Search PackMe ERP"
                />
              </div>
              ${
                state.ui.searchQuery.trim()
                  ? `
                  <div class="global-search-results">
                    ${
                      searchResults.length
                        ? searchResults
                            .map(function (r) {
                              return `
                                <button type="button" class="search-result-item" data-search-route="${PackMe.modals.escapeHtml(r.route)}">
                                  <div>
                                    <div class="search-result-title">${PackMe.modals.escapeHtml(r.title)}</div>
                                    <div class="search-result-meta">${PackMe.modals.escapeHtml(r.meta)}</div>
                                  </div>
                                  <span style="font-size:11px;color:#0B8BDC;">Open</span>
                                </button>
                              `;
                            })
                            .join('')
                        : '<div style="padding:12px;font-size:13px;color:#8B95A1;">No matching orders, tasks, or team records.</div>'
                    }
                  </div>
                `
                  : ''
              }
            </div>

            <div class="notif-wrap">
              <button type="button" class="notif-btn" id="erp-notif-btn" aria-label="Notifications" aria-expanded="${state.ui.notifOpen}">
                ${PackMe.icons.ui.bell}
                ${unreadCount > 0 ? '<span class="notif-dot"></span>' : ''}
              </button>
              ${
                state.ui.notifOpen
                  ? `
                  <div class="notif-popover">
                    <div class="notif-header">
                      <span style="font-size:13.5px;font-weight:600;color:#FFFFFF;">Notifications (${unreadCount})</span>
                      <button type="button" id="mark-all-read-btn" style="font-size:12px;color:#0B8BDC;">Mark all read</button>
                    </div>
                    <div class="notif-list">${notifsHtml}</div>
                  </div>
                `
                  : ''
              }
            </div>
          </div>
        </header>

        <div class="erp-body">
          ${state.ui.mobileSidebarOpen ? '<div class="erp-sidebar-backdrop" id="erp-sidebar-backdrop"></div>' : ''}
          <aside class="erp-sidebar ${state.ui.mobileSidebarOpen ? 'mobile-open' : ''}" aria-label="Sidebar Navigation">
            <nav class="erp-nav-list">
              ${navHtml}
            </nav>

            <div class="sidebar-profile-wrap">
              ${
                state.ui.profileMenuOpen
                  ? `
                  <div class="profile-menu-popover">
                    <button type="button" class="profile-menu-item" data-shell-route="settings">Account &amp; Profile</button>
                    <button type="button" class="profile-menu-item" id="relaunch-onboarding-btn">Run Onboarding Wizard</button>
                    <button type="button" class="profile-menu-item" data-shell-route="welcome">Back to Welcome Screen</button>
                  </div>
                `
                  : ''
              }
              <button type="button" class="sidebar-profile-card" id="sidebar-profile-btn" aria-expanded="${state.ui.profileMenuOpen}">
                <img src="${PackMe.modals.escapeHtml(state.userProfile.avatar)}" alt="${PackMe.modals.escapeHtml(state.userProfile.name)}" class="sidebar-avatar" />
                <div class="sidebar-profile-info">
                  <div class="sidebar-profile-name">${PackMe.modals.escapeHtml(state.userProfile.name)}</div>
                  <div class="sidebar-profile-role">${PackMe.modals.escapeHtml(state.userProfile.title)}</div>
                </div>
                <span style="color:#9CA3AF;">${PackMe.icons.ui.chevronDown}</span>
              </button>
            </div>
          </aside>

          <main class="erp-main">
            ${contentHtml}
          </main>
        </div>
      </div>
    `;
  }

  function bindShell(root, state) {
    root.querySelectorAll('[data-shell-route]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const route = el.getAttribute('data-shell-route');
        if (route) PackMe.store.navigate(route);
      });
    });

    const mobileBtn = root.querySelector('#erp-mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', function () {
        PackMe.store.setUi({ mobileSidebarOpen: !state.ui.mobileSidebarOpen });
      });
    }

    const backdrop = root.querySelector('#erp-sidebar-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        PackMe.store.setUi({ mobileSidebarOpen: false });
      });
    }

    const searchInput = root.querySelector('#global-erp-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const val = searchInput.value;
        const pos = searchInput.selectionStart;
        PackMe.store.setUi({ searchQuery: val });
        const fresh = document.getElementById('global-erp-search');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    root.querySelectorAll('[data-search-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const route = btn.getAttribute('data-search-route');
        PackMe.store.setUi({ searchQuery: '' });
        PackMe.store.navigate(route);
      });
    });

    const notifBtn = root.querySelector('#erp-notif-btn');
    if (notifBtn) {
      notifBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        PackMe.store.setUi({ notifOpen: !state.ui.notifOpen, profileMenuOpen: false });
      });
    }

    const markAllBtn = root.querySelector('#mark-all-read-btn');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', function () {
        PackMe.store.markAllNotificationsRead();
      });
    }

    root.querySelectorAll('[data-notif-id]').forEach(function (item) {
      item.addEventListener('click', function () {
        const id = item.getAttribute('data-notif-id');
        const route = item.getAttribute('data-notif-route');
        PackMe.store.markNotificationRead(id);
        if (route) PackMe.store.navigate(route);
      });
    });

    const profileBtn = root.querySelector('#sidebar-profile-btn');
    if (profileBtn) {
      profileBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        PackMe.store.setUi({ profileMenuOpen: !state.ui.profileMenuOpen, notifOpen: false });
      });
    }

    const relaunchBtn = root.querySelector('#relaunch-onboarding-btn');
    if (relaunchBtn) {
      relaunchBtn.addEventListener('click', function () {
        PackMe.store.setOnboardingStep(1);
      });
    }
  }

  PackMe.shell = {
    render: renderShell,
    bind: bindShell
  };
})(window);
