/* Reactive Application Store with LocalStorage Persistence */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});
  const STORAGE_KEY = 'packme_erp_prototype_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialState() {
    const seed = clone(PackMe.MOCK_DATA);
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          route: parsed.route || 'welcome',
          onboarding: Object.assign(seed.onboarding, parsed.onboarding || {}),
          userProfile: Object.assign(seed.userProfile, parsed.userProfile || {}),
          settings: Object.assign(seed.settings, parsed.settings || {}),
          dashboard: seed.dashboard,
          orders: Array.isArray(parsed.orders) ? parsed.orders : seed.orders,
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : seed.tasks,
          qualityChecks: Array.isArray(parsed.qualityChecks) ? parsed.qualityChecks : seed.qualityChecks,
          teamMembers: Array.isArray(parsed.teamMembers) ? parsed.teamMembers : seed.teamMembers,
          machines: Array.isArray(parsed.machines) ? parsed.machines : seed.machines,
          inventory: Array.isArray(parsed.inventory) ? parsed.inventory : seed.inventory,
          suppliers: Array.isArray(parsed.suppliers) ? parsed.suppliers : seed.suppliers,
          notifications: Array.isArray(parsed.notifications) ? parsed.notifications : seed.notifications,
          activities: Array.isArray(parsed.activities) ? parsed.activities : seed.activities,
          plans: seed.plans,
          ui: {
            revenueTimeframe: (parsed.ui && parsed.ui.revenueTimeframe) || 'Last 30 days',
            searchQuery: '',
            mobileSidebarOpen: false,
            notifOpen: false,
            profileMenuOpen: false,
            welcomeDropdownOpen: false,
            welcomeMobileNavOpen: false,
            ordersFilterStatus: 'All',
            ordersFilterType: 'All',
            ordersSearch: '',
            tasksTab: 'All',
            tasksSearch: '',
            qcTab: 'All',
            qcSearch: '',
            teamSearch: '',
            teamDeptFilter: 'All',
            productionTab: 'stages',
            productionStageFilter: 'All',
            settingsTab: 'company'
          }
        };
      }
    } catch (_) {
      // Ignore storage read errors in restricted contexts
    }

    return Object.assign(seed, {
      route: 'welcome',
      ui: {
        revenueTimeframe: 'Last 30 days',
        searchQuery: '',
        mobileSidebarOpen: false,
        notifOpen: false,
        profileMenuOpen: false,
        welcomeDropdownOpen: false,
        welcomeMobileNavOpen: false,
        ordersFilterStatus: 'All',
        ordersFilterType: 'All',
        ordersSearch: '',
        tasksTab: 'All',
        tasksSearch: '',
        qcTab: 'All',
        qcSearch: '',
        teamSearch: '',
        teamDeptFilter: 'All',
        productionTab: 'stages',
        productionStageFilter: 'All',
        settingsTab: 'company'
      }
    });
  }

  let state = loadInitialState();
  const listeners = new Set();

  function persist() {
    try {
      const toSave = {
        route: state.route,
        onboarding: state.onboarding,
        userProfile: state.userProfile,
        settings: state.settings,
        orders: state.orders,
        tasks: state.tasks,
        qualityChecks: state.qualityChecks,
        teamMembers: state.teamMembers,
        machines: state.machines,
        inventory: state.inventory,
        suppliers: state.suppliers,
        notifications: state.notifications,
        activities: state.activities,
        ui: { revenueTimeframe: state.ui.revenueTimeframe }
      };
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function notify() {
    persist();
    listeners.forEach(function (fn) {
      fn(state);
    });
  }

  PackMe.store = {
    getState: function () {
      return state;
    },
    subscribe: function (fn) {
      listeners.add(fn);
      return function () {
        listeners.delete(fn);
      };
    },
    navigate: function (route, scrollTarget) {
      state.route = route;
      state.ui.mobileSidebarOpen = false;
      state.ui.notifOpen = false;
      state.ui.profileMenuOpen = false;
      state.ui.welcomeDropdownOpen = false;
      state.ui.welcomeMobileNavOpen = false;
      notify();
      if (scrollTarget) {
        setTimeout(function () {
          const el = document.getElementById(scrollTarget);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      } else {
        global.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    setUi: function (patch) {
      Object.assign(state.ui, patch);
      notify();
    },
    setOnboardingStep: function (step) {
      state.onboarding.currentStep = step;
      state.route = 'onboarding';
      notify();
      global.scrollTo({ top: 0, behavior: 'auto' });
    },
    updateOnboarding: function (patch) {
      Object.assign(state.onboarding, patch);
      notify();
    },
    updateCompanyDetails: function (patch, silent) {
      Object.assign(state.onboarding.company, patch);
      if (silent) {
        persist();
      } else {
        notify();
      }
    },
    addInvitedMember: function (member) {
      const id = 'tm-' + Date.now();
      const entry = {
        id: id,
        name: member.name.trim(),
        email: member.email.trim(),
        department: member.department,
        role: member.role,
        status: 'Active'
      };
      state.onboarding.invitedMembers.push(entry);
      notify();
      return entry;
    },
    updateInvitedMember: function (id, patch) {
      const idx = state.onboarding.invitedMembers.findIndex(function (m) { return m.id === id; });
      if (idx !== -1) {
        Object.assign(state.onboarding.invitedMembers[idx], patch);
        notify();
      }
    },
    removeInvitedMember: function (id) {
      state.onboarding.invitedMembers = state.onboarding.invitedMembers.filter(function (m) { return m.id !== id; });
      notify();
    },
    completeOnboarding: function () {
      state.onboarding.completed = true;
      // Sync invited members into teamMembers without duplicating by email
      state.onboarding.invitedMembers.forEach(function (inv) {
        const exists = state.teamMembers.some(function (tm) {
          return tm.email.toLowerCase() === inv.email.toLowerCase();
        });
        if (!exists) {
          state.teamMembers.unshift(clone(inv));
        }
      });
      state.activities.unshift({
        title: 'Workspace onboarding completed (' + (state.onboarding.company.name || 'PackMe Plant') + ')',
        meta: 'Role: ' + state.onboarding.selectedRole + ' • ' + state.onboarding.invitedMembers.length + ' team member(s) invited',
        time: 'Just now'
      });
      notify();
    },
    addOrder: function (order) {
      const num = 1268 + state.orders.length * 2;
      const newOrder = Object.assign(
        {
          id: '#WO-' + num,
          orderDate: new Date().toISOString().slice(0, 10),
          progress: order.status === 'Completed' ? 100 : order.status === 'Pending' ? 10 : 35,
          stage: order.status === 'Completed' ? 'Packing & Dispatch' : 'Material Prep',
          department: 'Production',
          iconType: 'blue',
          priority: 'Medium',
          material: 'Corrugated / Kraft Board',
          notes: ''
        },
        order
      );
      state.orders.unshift(newOrder);
      state.activities.unshift({
        title: 'Created new work order ' + newOrder.id + ' for ' + newOrder.client,
        meta: newOrder.packagingType + ' • Qty ' + Number(newOrder.quantity).toLocaleString(),
        time: 'Just now'
      });
      notify();
      return newOrder;
    },
    updateOrder: function (id, patch) {
      const order = state.orders.find(function (o) { return o.id === id; });
      if (order) {
        Object.assign(order, patch);
        if (patch.status === 'Completed') order.progress = 100;
        notify();
      }
    },
    deleteOrder: function (id) {
      state.orders = state.orders.filter(function (o) { return o.id !== id; });
      notify();
    },
    addTask: function (task) {
      const newTask = Object.assign(
        {
          id: 'TSK-' + (210 + state.tasks.length),
          status: 'Pending'
        },
        task
      );
      state.tasks.unshift(newTask);
      state.activities.unshift({
        title: 'Assigned task "' + newTask.title + '" to ' + newTask.assignee,
        meta: newTask.department + ' • Priority: ' + newTask.priority,
        time: 'Just now'
      });
      notify();
    },
    updateTask: function (id, patch) {
      const task = state.tasks.find(function (t) { return t.id === id; });
      if (task) {
        Object.assign(task, patch);
        notify();
      }
    },
    deleteTask: function (id) {
      state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
      notify();
    },
    updateQualityCheck: function (id, patch) {
      const qc = state.qualityChecks.find(function (q) { return q.id === id; });
      if (qc) {
        Object.assign(qc, patch);
        state.activities.unshift({
          title: 'QC ' + qc.id + ' (' + qc.orderId + ') marked as ' + qc.status,
          meta: 'Inspector: ' + qc.inspector,
          time: 'Just now'
        });
        notify();
      }
    },
    addQualityCheck: function (qc) {
      const newQc = Object.assign(
        {
          id: 'QC-' + (413 + state.qualityChecks.length),
          inspectionDate: new Date().toISOString().slice(0, 10),
          checklist: { dimensions: true, printRegistration: true, sealStrength: true, surfaceFinish: true }
        },
        qc
      );
      state.qualityChecks.unshift(newQc);
      notify();
    },
    addTeamMember: function (member) {
      const entry = Object.assign({ id: 'tm-' + Date.now(), status: 'Active' }, member);
      state.teamMembers.unshift(entry);
      state.activities.unshift({
        title: 'Added ' + entry.name + ' to ' + entry.department,
        meta: 'Access Role: ' + entry.role,
        time: 'Just now'
      });
      notify();
    },
    updateTeamMember: function (id, patch) {
      const m = state.teamMembers.find(function (t) { return t.id === id; });
      if (m) {
        Object.assign(m, patch);
        notify();
      }
    },
    deleteTeamMember: function (id) {
      state.teamMembers = state.teamMembers.filter(function (t) { return t.id !== id; });
      notify();
    },
    updateProfile: function (patch) {
      Object.assign(state.userProfile, patch);
      notify();
    },
    updateSettings: function (patch) {
      Object.assign(state.settings, patch);
      notify();
    },
    markAllNotificationsRead: function () {
      state.notifications.forEach(function (n) { n.unread = false; });
      notify();
    },
    markNotificationRead: function (id) {
      const n = state.notifications.find(function (item) { return item.id === id; });
      if (n) n.unread = false;
      notify();
    },
    resetDemoData: function () {
      try {
        global.localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      state = loadInitialState();
      notify();
    }
  };
})(window);
