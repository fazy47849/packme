/* Realistic B2B Packaging Production Seed Data for PackMe ERP */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  PackMe.MOCK_DATA = {
    onboarding: {
      completed: false,
      currentStep: 1,
      selectedRole: 'Marketing Manager',
      company: {
        name: '',
        industry: '',
        size: '',
        productionType: '',
        location: ''
      },
      invitedMembers: [
        {
          id: 'tm-1',
          name: 'Wade Warren',
          email: 'wadewarren@example.com',
          department: 'Production',
          role: 'Manager',
          status: 'Active'
        },
        {
          id: 'tm-2',
          name: 'Jane Cooper',
          email: 'janecooper@example.com',
          department: 'Quality Control',
          role: 'Viewer',
          status: 'Active'
        }
      ]
    },

    userProfile: {
      name: 'Jane Cooper',
      title: 'Supply Chain Mgr',
      email: 'janecooper@packme-erp.com',
      phone: '+1 (415) 890-3421',
      avatar: 'assets/avatar-jane.jpg'
    },

    settings: {
      plan: 'Professional',
      billingCycle: 'monthly',
      defaultShiftHours: '08:00 - 17:00',
      autoAssignQc: true,
      requireArtworkApproval: true,
      notifications: {
        qcAlerts: true,
        orderUpdates: true,
        machineDowntime: true,
        dailyDigest: false
      },
      teamDefaults: {
        defaultRole: 'Operator',
        requireTwoFactor: false,
        allowSelfTaskAssign: true
      }
    },

    dashboard: {
      productOverview: {
        subtitle: 'Monthly Overview',
        range: 'April 1-28',
        bars: [
          { label: 'Apr 2', bar: 42, line: 34, color: '#053B95' },
          { label: 'Apr 5', bar: 64, line: 64, color: '#3252FF' },
          { label: 'Apr 9', bar: 34, line: 18, color: '#4C8BFF' },
          { label: 'Apr 12', bar: 46, line: 34, color: '#053B95' },
          { label: 'Apr 16', bar: 72, line: 10, color: '#3252FF' },
          { label: 'Apr 20', bar: 55, line: 70, color: '#4C8BFF' },
          { label: 'Apr 24', bar: 38, line: 30, color: '#053B95' },
          { label: 'Apr 28', bar: 31, line: 52, color: '#3252FF' }
        ],
        lineExtra: 10
      },
      clients: {
        total: '45623',
        caption: 'Clients this month',
        range: 'April 1-28',
        segments: [
          { label: 'Active Clients', pct: 52, color: '#19A739' },
          { label: 'In Progress', pct: 30, color: '#1E5EFF' },
          { label: 'Pending', pct: 12, color: '#9353D3' },
          { label: 'Inactive', pct: 6, color: '#F58B1F' }
        ]
      },
      productionSummary: {
        outputValue: '250.0',
        outputPct: 68,
        defectValue: '349',
        defectPct: 35
      },
      revenueByTimeframe: {
        'Last 7 days': {
          points: [
            { x: 'Apr 24', y: 42 },
            { x: 'Apr 25', y: 58 },
            { x: 'Apr 26', y: 46 },
            { x: 'Apr 27', y: 74 },
            { x: 'Apr 28', y: 61 },
            { x: 'Apr 29', y: 82 },
            { x: 'Apr 30', y: 78 }
          ],
          ticks: ['Apr 24', 'Apr 26', 'Apr 28', 'Apr 30'],
          totalRevenue: '$4,280',
          revenueTrend: '8%',
          orderValue: '$58.40',
          orderTrend: '6%',
          newCustomers: '245',
          customersTrend: '11%'
        },
        'Last 30 days': {
          points: [
            { x: 'Apr 1', y: 12 },
            { x: 'Apr 4', y: 86 },
            { x: 'Apr 8', y: 31 },
            { x: 'Apr 11', y: 50 },
            { x: 'Apr 15', y: 31 },
            { x: 'Apr 20', y: 94 },
            { x: 'Apr 25', y: 50 },
            { x: 'Apr 30', y: 90 },
            { x: 'May 1', y: 12 }
          ],
          ticks: ['Apr 4', 'Apr 11', 'Apr 20', 'Apr 30'],
          totalRevenue: '$12,800',
          revenueTrend: '6%',
          orderValue: '$53.10',
          orderTrend: '5%',
          newCustomers: '980',
          customersTrend: '14%'
        },
        'Last 90 days': {
          points: [
            { x: 'Feb 1', y: 36 },
            { x: 'Feb 18', y: 64 },
            { x: 'Mar 4', y: 52 },
            { x: 'Mar 18', y: 81 },
            { x: 'Apr 2', y: 68 },
            { x: 'Apr 16', y: 92 },
            { x: 'Apr 30', y: 88 }
          ],
          ticks: ['Feb 1', 'Mar 4', 'Apr 2', 'Apr 30'],
          totalRevenue: '$38,420',
          revenueTrend: '12%',
          orderValue: '$55.80',
          orderTrend: '9%',
          newCustomers: '2,840',
          customersTrend: '18%'
        }
      }
    },

    orders: [
      {
        id: '#WO-1254',
        client: 'FreshCart Foods Ltd.',
        packagingType: 'Corrugated Mailer Boxes',
        material: '3-Ply E-Flute Kraft',
        quantity: 12000,
        orderDate: '2026-04-12',
        expectedDelivery: '2026-04-28',
        status: 'In Progress',
        progress: 70,
        stage: 'Folding & Gluing',
        department: 'Finishing',
        assignee: 'Wade Warren',
        priority: 'High',
        iconType: 'amber',
        notes: 'Matte aqueous varnish with 2-color flexo brand stamp.'
      },
      {
        id: '#WO-1256',
        client: 'MediCare Labs',
        packagingType: 'Folding Pharma Cartons',
        material: '350 GSM SBS Paperboard',
        quantity: 25000,
        orderDate: '2026-04-15',
        expectedDelivery: '2026-05-03',
        status: 'In Progress',
        progress: 30,
        stage: 'Printing',
        department: 'Offset Printing',
        assignee: 'Elena Rostova',
        priority: 'High',
        iconType: 'blue',
        notes: 'Braille embossing + tamper-evident tuck flap required.'
      },
      {
        id: '#WO-1258',
        client: 'Verdant Skincare',
        packagingType: 'Rigid Gift Cartons',
        material: '1200 GSM Greyboard + Linen Wrap',
        quantity: 5500,
        orderDate: '2026-04-04',
        expectedDelivery: '2026-04-22',
        status: 'Completed',
        progress: 100,
        stage: 'Packing & Dispatch',
        department: 'Dispatch',
        assignee: 'Marcus Vance',
        priority: 'Medium',
        iconType: 'coral',
        notes: 'Passed final QC batch #QC-409 with 99.6% yield.'
      },
      {
        id: '#WO-1260',
        client: 'Roast & Co. Coffee',
        packagingType: 'Stand-Up Barrier Pouches',
        material: 'PET / AL / PE Matte Laminate',
        quantity: 18000,
        orderDate: '2026-04-16',
        expectedDelivery: '2026-05-01',
        status: 'In Progress',
        progress: 80,
        stage: 'Quality Check',
        department: 'Quality Control',
        assignee: 'Jane Cooper',
        priority: 'High',
        iconType: 'purple',
        notes: 'Degassing valve insertion & heat-seal pressure test.'
      },
      {
        id: '#WO-1262',
        client: 'Nordic Beverages',
        packagingType: 'Waterproof Bottle Labels',
        material: 'BOPP White Film Roll',
        quantity: 60000,
        orderDate: '2026-04-18',
        expectedDelivery: '2026-05-06',
        status: 'Pending',
        progress: 15,
        stage: 'Material Prep',
        department: 'Procurement',
        assignee: 'Arjun Patel',
        priority: 'Medium',
        iconType: 'blue',
        notes: 'Awaiting Pantone 286C ink batch verification.'
      },
      {
        id: '#WO-1264',
        client: 'UrbanBite Bakery',
        packagingType: 'Window Pastry Cartons',
        material: '300 GSM Food-Grade Kraft',
        quantity: 9500,
        orderDate: '2026-04-19',
        expectedDelivery: '2026-05-04',
        status: 'In Progress',
        progress: 55,
        stage: 'Die Cutting',
        department: 'Die Cutting',
        assignee: 'Devon Brooks',
        priority: 'Low',
        iconType: 'amber',
        notes: 'Cellulose clear window film application scheduled after die-cut.'
      },
      {
        id: '#WO-1267',
        client: 'Apex Electronics',
        packagingType: 'Heavy-Duty Shipping Cartons',
        material: '5-Ply Double Wall Corrugated',
        quantity: 4200,
        orderDate: '2026-04-10',
        expectedDelivery: '2026-04-24',
        status: 'Completed',
        progress: 100,
        stage: 'Packing & Dispatch',
        department: 'Dispatch',
        assignee: 'Wade Warren',
        priority: 'Medium',
        iconType: 'coral',
        notes: 'ECT-44 crush test certified; palletized for freight pickup.'
      }
    ],

    tasks: [
      {
        id: 'TSK-201',
        title: 'Calibrate Heidelberg 6-Color Offset Press',
        orderId: '#WO-1256',
        department: 'Offset Printing',
        assignee: 'Elena Rostova',
        priority: 'High',
        dueDate: '2026-04-25',
        status: 'In Progress'
      },
      {
        id: 'TSK-202',
        title: 'Verify Die-Cut Crease Tolerance on Kraft Sheets',
        orderId: '#WO-1264',
        department: 'Die Cutting',
        assignee: 'Devon Brooks',
        priority: 'Medium',
        dueDate: '2026-04-26',
        status: 'In Progress'
      },
      {
        id: 'TSK-203',
        title: 'Seal Integrity Sample Pull for Coffee Pouches',
        orderId: '#WO-1260',
        department: 'Quality Control',
        assignee: 'Jane Cooper',
        priority: 'High',
        dueDate: '2026-04-24',
        status: 'Pending'
      },
      {
        id: 'TSK-204',
        title: 'Stage 3-Ply Corrugated Pallets at Line B',
        orderId: '#WO-1254',
        department: 'Production',
        assignee: 'Wade Warren',
        priority: 'Medium',
        dueDate: '2026-04-24',
        status: 'Completed'
      },
      {
        id: 'TSK-205',
        title: 'Inspect BOPP Film Roll Tension Before Slitting',
        orderId: '#WO-1262',
        department: 'Procurement',
        assignee: 'Arjun Patel',
        priority: 'Low',
        dueDate: '2026-04-29',
        status: 'Pending'
      },
      {
        id: 'TSK-206',
        title: 'Sign Off Dispatch Manifest for Verdant Cartons',
        orderId: '#WO-1258',
        department: 'Dispatch',
        assignee: 'Marcus Vance',
        priority: 'High',
        dueDate: '2026-04-22',
        status: 'Completed'
      }
    ],

    qualityChecks: [
      {
        id: 'QC-412',
        orderId: '#WO-1260',
        product: 'Stand-Up Barrier Pouches',
        inspector: 'Jane Cooper',
        inspectionDate: '2026-04-24',
        status: 'Needs Review',
        sampleSize: '120 units',
        defectRate: '2.8%',
        checklist: { dimensions: true, printRegistration: true, sealStrength: false, surfaceFinish: true },
        notes: 'Two edge seals showed minor delamination at 185°C; adjusting dwell time by +0.2s.'
      },
      {
        id: 'QC-411',
        orderId: '#WO-1254',
        product: 'Corrugated Mailer Boxes',
        inspector: 'Priya Nair',
        inspectionDate: '2026-04-24',
        status: 'Pass',
        sampleSize: '80 units',
        defectRate: '0.6%',
        checklist: { dimensions: true, printRegistration: true, sealStrength: true, surfaceFinish: true },
        notes: 'Fold crease alignment within +/- 0.3mm spec.'
      },
      {
        id: 'QC-410',
        orderId: '#WO-1256',
        product: 'Folding Pharma Cartons',
        inspector: 'Jane Cooper',
        inspectionDate: '2026-04-25',
        status: 'Pending',
        sampleSize: '150 units',
        defectRate: '—',
        checklist: { dimensions: true, printRegistration: true, sealStrength: false, surfaceFinish: false },
        notes: 'Awaiting Braille embossing depth gauge check after first 2,000 sheets.'
      },
      {
        id: 'QC-409',
        orderId: '#WO-1258',
        product: 'Rigid Gift Cartons',
        inspector: 'Priya Nair',
        inspectionDate: '2026-04-21',
        status: 'Pass',
        sampleSize: '60 units',
        defectRate: '0.4%',
        checklist: { dimensions: true, printRegistration: true, sealStrength: true, surfaceFinish: true },
        notes: 'Approved for dispatch; zero corner-wrap bubbles.'
      },
      {
        id: 'QC-408',
        orderId: '#WO-1264',
        product: 'Window Pastry Cartons',
        inspector: 'Jane Cooper',
        inspectionDate: '2026-04-23',
        status: 'Needs Review',
        sampleSize: '100 units',
        defectRate: '3.1%',
        checklist: { dimensions: true, printRegistration: false, sealStrength: true, surfaceFinish: true },
        notes: 'Cyan registration drifted 0.5mm on outer flap; press plate re-aligned.'
      }
    ],

    teamMembers: [
      {
        id: 'tm-1',
        name: 'Wade Warren',
        email: 'wadewarren@example.com',
        department: 'Production',
        role: 'Manager',
        status: 'Active'
      },
      {
        id: 'tm-2',
        name: 'Jane Cooper',
        email: 'janecooper@example.com',
        department: 'Quality Control',
        role: 'QC Inspector',
        status: 'Active'
      },
      {
        id: 'tm-3',
        name: 'Elena Rostova',
        email: 'elena.r@packme-erp.com',
        department: 'Offset Printing',
        role: 'Supervisor',
        status: 'On Shift'
      },
      {
        id: 'tm-4',
        name: 'Devon Brooks',
        email: 'devon.b@packme-erp.com',
        department: 'Die Cutting',
        role: 'Operator',
        status: 'On Shift'
      },
      {
        id: 'tm-5',
        name: 'Marcus Vance',
        email: 'marcus.v@packme-erp.com',
        department: 'Dispatch',
        role: 'Supervisor',
        status: 'Active'
      },
      {
        id: 'tm-6',
        name: 'Priya Nair',
        email: 'priya.n@packme-erp.com',
        department: 'Quality Control',
        role: 'QC Inspector',
        status: 'On Shift'
      },
      {
        id: 'tm-7',
        name: 'Arjun Patel',
        email: 'arjun.p@packme-erp.com',
        department: 'Procurement',
        role: 'Admin',
        status: 'Away'
      }
    ],

    machines: [
      { id: 'MCH-01', name: 'Heidelberg Speedmaster XL 106', line: 'Printing Line A', status: 'Running', utilization: 92, currentOrder: '#WO-1256', nextService: '2026-05-12' },
      { id: 'MCH-02', name: 'Bobst Novacut 106 E Die-Cutter', line: 'Cutting Line B', status: 'Running', utilization: 85, currentOrder: '#WO-1264', nextService: '2026-05-04' },
      { id: 'MCH-03', name: 'Folder-Gluer Expertfold 110', line: 'Finishing Line C', status: 'Running', utilization: 88, currentOrder: '#WO-1254', nextService: '2026-05-18' },
      { id: 'MCH-04', name: 'Totani Pouch Heat-Sealer S80', line: 'Flexible Line D', status: 'Inspection', utilization: 64, currentOrder: '#WO-1260', nextService: '2026-04-27' },
      { id: 'MCH-05', name: 'BHS Corrugator 2500mm', line: 'Board Line E', status: 'Idle', utilization: 42, currentOrder: 'Scheduled', nextService: '2026-06-01' }
    ],

    inventory: [
      { sku: 'MAT-KRF-300', name: '3-Ply E-Flute Kraft Sheets', category: 'Corrugated Board', stock: '18,400 sheets', reorderPoint: '5,000 sheets', status: 'In Stock' },
      { sku: 'MAT-SBS-350', name: '350 GSM SBS Virgin Paperboard', category: 'Paperboard', stock: '9,200 sheets', reorderPoint: '4,000 sheets', status: 'In Stock' },
      { sku: 'MAT-BOPP-60', name: 'BOPP Matte Barrier Film Roll', category: 'Flexible Film', stock: '1,450 m', reorderPoint: '2,000 m', status: 'Low Stock' },
      { sku: 'INK-CMYK-UV', name: 'Low-Migration UV Process Ink Set', category: 'Inks & Coatings', stock: '420 kg', reorderPoint: '150 kg', status: 'In Stock' },
      { sku: 'ADH-EVA-90', name: 'Food-Grade Hot Melt Box Glue', category: 'Adhesives', stock: '110 kg', reorderPoint: '120 kg', status: 'Low Stock' }
    ],

    suppliers: [
      { id: 'SUP-01', name: 'WestRock Paper & Board Co.', material: 'Corrugated & SBS Board', leadTime: '4 days', rating: '4.9', status: 'Verified' },
      { id: 'SUP-02', name: 'FlexoFilm Polymers Ltd.', material: 'PET / BOPP Laminate Rolls', leadTime: '6 days', rating: '4.7', status: 'Verified' },
      { id: 'SUP-03', name: 'ChromaPack Inks GmbH', material: 'Food-Safe UV & Flexo Inks', leadTime: '5 days', rating: '4.8', status: 'Verified' },
      { id: 'SUP-04', name: 'BondTight Industrial Adhesives', material: 'Hot Melt & Cold Emulsion Glues', leadTime: '3 days', rating: '4.5', status: 'Review' }
    ],

    notifications: [
      {
        id: 'notif-1',
        title: 'QC Review Required on #WO-1260',
        detail: 'Stand-Up Barrier Pouches flagged for seal temperature check.',
        time: '12 mins ago',
        unread: true,
        targetPage: 'quality'
      },
      {
        id: 'notif-2',
        title: 'Work Order #WO-1258 Completed',
        detail: '5,500 Rigid Gift Cartons passed final QC and moved to Dispatch.',
        time: '1 hr ago',
        unread: true,
        targetPage: 'orders'
      },
      {
        id: 'notif-3',
        title: 'Low Stock Alert: BOPP Matte Film',
        detail: 'Remaining inventory (1,450 m) is below 2,000 m reorder threshold.',
        time: '3 hrs ago',
        unread: false,
        targetPage: 'inventory'
      }
    ],

    activities: [
      { title: 'Wade Warren updated #WO-1254 progress to 70%', meta: 'Finishing Department • Folder-Gluer Line C', time: '18 mins ago' },
      { title: 'Jane Cooper logged QC Batch #QC-412 for #WO-1260', meta: 'Quality Control • Needs Review (2.8% defect sample)', time: '34 mins ago' },
      { title: 'Elena Rostova started offset print run for #WO-1256', meta: 'Offset Printing • Heidelberg XL 106', time: '2 hrs ago' },
      { title: 'Marcus Vance dispatched #WO-1258 to Verdant Skincare', meta: 'Dispatch • 5,500 units delivered on schedule', time: '4 hrs ago' }
    ],

    plans: [
      {
        name: 'Starter',
        desc: 'For small packaging businesses getting started.',
        monthly: '₹999',
        yearly: '₹799',
        popular: false,
        cta: 'Choose Starter',
        features: [
          'Up to 5 team members',
          'Production dashboard',
          'Basic task management',
          'Production progress tracking',
          'Basic reports'
        ]
      },
      {
        name: 'Professional',
        desc: 'For growing packaging production teams.',
        monthly: '₹2,499',
        yearly: '₹1,999',
        popular: true,
        cta: 'Choose Professional',
        features: [
          'Up to 25 team members',
          'Everything in Starter',
          'Advanced production tracking',
          'Department management',
          'Quality control tracking',
          'Detailed analytics and reports'
        ]
      },
      {
        name: 'Enterprise',
        desc: 'For large-scale manufacturing businesses.',
        monthly: 'Custom Pricing',
        yearly: 'Custom Pricing',
        popular: false,
        cta: 'Contact Sales',
        features: [
          'Unlimited team members (subject to agreement)',
          'Everything in Professional',
          'Custom role permissions',
          'Advanced workflow management',
          'Priority support',
          'Custom integrations'
        ]
      }
    ]
  };
})(window);
