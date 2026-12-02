/* Screen 1: Welcome Screen — Faithful Recreation of welcome screen.jpg */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function renderWelcome(state) {
    const dropdownOpen = state.ui.welcomeDropdownOpen;
    const mobileOpen = state.ui.welcomeMobileNavOpen;

    return `
      <div class="welcome-page">
        <header class="welcome-nav">
          <a href="#welcome" class="welcome-nav-brand" data-nav-welcome="true">
            ${PackMe.icons.logo('light')}
          </a>

          <nav class="welcome-nav-links ${mobileOpen ? 'open' : ''}" aria-label="Primary navigation">
            <div class="welcome-nav-item">
              <button type="button" class="welcome-nav-link active" id="welcome-overview-trigger" aria-expanded="${dropdownOpen}">
                Overview
                ${PackMe.icons.ui.chevronDown}
              </button>
              ${
                dropdownOpen
                  ? `
                  <div class="welcome-nav-dropdown" role="menu">
                    <button type="button" class="welcome-dropdown-link" data-goto-route="overview">
                      <span>Dashboard Overview</span>
                      <span style="font-size:11px;color:#64748B;">ERP</span>
                    </button>
                    <button type="button" class="welcome-dropdown-link" data-goto-route="orders">
                      <span>Orders &amp; Work Orders</span>
                    </button>
                    <button type="button" class="welcome-dropdown-link" data-goto-route="quality">
                      <span>Quality Control</span>
                    </button>
                    <button type="button" class="welcome-dropdown-link" data-open-plans="true">
                      <span>Plans &amp; Pricing</span>
                    </button>
                  </div>
                `
                  : ''
              }
            </div>
            <button type="button" class="welcome-nav-link" data-goto-route="production">Production</button>
            <button type="button" class="welcome-nav-link" data-goto-route="inventory">Inventory</button>
            <button type="button" class="welcome-nav-link" data-scroll-about="true">About</button>
            <button type="button" class="btn-enquire" id="welcome-enquire-btn">Enquire now</button>
          </nav>

          <button type="button" class="welcome-mobile-toggle" id="welcome-mobile-toggle" aria-label="Toggle menu">
            ${PackMe.icons.ui.menu}
          </button>
        </header>

        <section class="welcome-hero">
          <div class="welcome-hero-left">
            <span class="hero-badge">Printing &amp; Packaging</span>
            <h1 class="hero-title">Every Box Has a Process.<br/>We Make It Seamless.</h1>
            <p class="hero-subtitle">
              From the first order to the final dispatch, bring your people, machines and production workflows together in one connected platform.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn-hero-primary" id="welcome-get-started-btn">
                Get Started
              </button>
              <button type="button" class="btn-hero-outline" id="welcome-explore-btn">
                Explore Platform
              </button>
              <button type="button" class="btn-hero-outline" id="welcome-workflow-btn">
                View Workflow
              </button>
            </div>
          </div>

          <div class="welcome-hero-media">
            <img src="assets/hero-robot.jpg" alt="Automated robotic packaging arm moving cardboard boxes along a conveyor line" />
          </div>
        </section>

        <section class="welcome-about" id="about-packaging">
          <div class="welcome-about-photo">
            <img src="assets/factory-team.jpg" alt="Packaging production staff operating inspection equipment on the manufacturing floor" />
          </div>
          <div class="welcome-about-copy">
            <p>
              Packaging production is the process of transforming raw materials such as paper, cardboard, corrugated sheets and other packaging materials into finished packaging products like boxes, cartons, labels and pouches. It involves multiple stages, including order processing, design and artwork approval, material procurement, production planning, printing, cutting, folding, gluing, quality inspection, packing and dispatch. Each stage requires coordination between different departments, employees and machines to ensure that products meet customer requirements, maintain quality standards and reach customers on time. Efficient packaging production management helps manufacturers streamline operations, reduce delays, minimize material waste, and maintain full visibility across every shift.
            </p>
          </div>
        </section>

        <section class="welcome-workflow" id="workflow-overview">
          <div class="welcome-workflow-header">
            <div>
              <h2 class="welcome-workflow-title">Connected Packaging Production Workflow</h2>
              <p class="welcome-workflow-sub">End-to-end operational visibility designed for printing, converting, and dispatch teams.</p>
            </div>
            <button type="button" class="btn btn-primary" id="welcome-workflow-start">Start Workspace Setup</button>
          </div>

          <div class="welcome-workflow-grid">
            <div class="workflow-step-card">
              <span class="workflow-step-num">1</span>
              <h3>Order Intake &amp; Prep</h3>
              <p>Capture client box specs, board grades, artwork sign-offs, and raw material allocation in one order record.</p>
            </div>
            <div class="workflow-step-card">
              <span class="workflow-step-num">2</span>
              <h3>Printing &amp; Die Cutting</h3>
              <p>Assign press operators, track Heidelberg &amp; Bobst line progress, and monitor batch output per shift.</p>
            </div>
            <div class="workflow-step-card">
              <span class="workflow-step-num">3</span>
              <h3>Quality Control Gates</h3>
              <p>Run dimensional, print registration, and seal-strength inspections with Pass / Needs Review audit trails.</p>
            </div>
            <div class="workflow-step-card">
              <span class="workflow-step-num">4</span>
              <h3>Packing &amp; Dispatch</h3>
              <p>Confirm finished pallet counts, generate delivery readiness updates, and review production KPIs in real time.</p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function bindWelcome(root, state) {
    const getStartedBtn = root.querySelector('#welcome-get-started-btn');
    if (getStartedBtn) {
      getStartedBtn.addEventListener('click', function () {
        PackMe.store.setOnboardingStep(1);
      });
    }

    const wfStartBtn = root.querySelector('#welcome-workflow-start');
    if (wfStartBtn) {
      wfStartBtn.addEventListener('click', function () {
        PackMe.store.setOnboardingStep(1);
      });
    }

    const exploreBtn = root.querySelector('#welcome-explore-btn');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', function () {
        PackMe.store.navigate('overview');
      });
    }

    const wfBtn = root.querySelector('#welcome-workflow-btn');
    if (wfBtn) {
      wfBtn.addEventListener('click', function () {
        const el = document.getElementById('workflow-overview');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const enquireBtn = root.querySelector('#welcome-enquire-btn');
    if (enquireBtn) {
      enquireBtn.addEventListener('click', function () {
        PackMe.modals.openEnquire('enquiry');
      });
    }

    const overviewTrigger = root.querySelector('#welcome-overview-trigger');
    if (overviewTrigger) {
      overviewTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        PackMe.store.setUi({ welcomeDropdownOpen: !state.ui.welcomeDropdownOpen });
      });
    }

    const mobileToggle = root.querySelector('#welcome-mobile-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', function () {
        PackMe.store.setUi({ welcomeMobileNavOpen: !state.ui.welcomeMobileNavOpen });
      });
    }

    root.querySelectorAll('[data-goto-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.navigate(btn.getAttribute('data-goto-route'));
      });
    });

    root.querySelectorAll('[data-scroll-about]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ welcomeMobileNavOpen: false });
        const el = document.getElementById('about-packaging');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-open-plans]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PackMe.store.setUi({ welcomeDropdownOpen: false });
        PackMe.modals.openEnquire('plans');
      });
    });
  }

  PackMe.pages = PackMe.pages || {};
  PackMe.pages.welcome = {
    render: renderWelcome,
    bind: bindWelcome
  };
})(window);
