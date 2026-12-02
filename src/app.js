/* Main Application Router & Lifecycle Bootstrap */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function renderApp() {
    const root = document.getElementById('app');
    if (!root) return;
    const state = PackMe.store.getState();
    const page = PackMe.pages[state.route] || PackMe.pages.overview;
    root.innerHTML = page.render(state);
    if (typeof page.bind === 'function') {
      page.bind(root, state);
    }
  }

  // Close open popovers when clicking outside
  document.addEventListener('click', function (e) {
    const state = PackMe.store.getState();
    const needClose =
      state.ui.notifOpen ||
      state.ui.profileMenuOpen ||
      state.ui.welcomeDropdownOpen;
    if (!needClose) return;

    const target = e.target;
    if (
      !target.closest('.notif-wrap') &&
      !target.closest('.sidebar-profile-wrap') &&
      !target.closest('.welcome-nav-item')
    ) {
      PackMe.store.setUi({
        notifOpen: false,
        profileMenuOpen: false,
        welcomeDropdownOpen: false
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      PackMe.modals.close();
      const state = PackMe.store.getState();
      if (state.ui.notifOpen || state.ui.profileMenuOpen || state.ui.welcomeDropdownOpen) {
        PackMe.store.setUi({
          notifOpen: false,
          profileMenuOpen: false,
          welcomeDropdownOpen: false
        });
      }
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    PackMe.store.subscribe(renderApp);
    renderApp();
  });
})(window);
