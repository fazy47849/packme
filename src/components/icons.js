/* Crisp Custom SVG Icons, PackMe 3D Ribbon Logo & Isometric Onboarding Illustrations */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  function logo(theme) {
    const textColor = theme === 'light' ? '#0B0F14' : '#FFFFFF';
    const uid = theme === 'light' ? 'light' : 'dark';
    return `
      <span class="packme-logo" style="display:inline-flex;align-items:center;gap:10px;">
        <svg width="30" height="34" viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="pmBlueTop-${uid}" x1="4" y1="2" x2="32" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#3BB2FF"/>
              <stop offset="55%" stop-color="#0077E6"/>
              <stop offset="100%" stop-color="#0044A8"/>
            </linearGradient>
            <linearGradient id="pmBlueLeg-${uid}" x1="4" y1="12" x2="14" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1E88FF"/>
              <stop offset="100%" stop-color="#0046B8"/>
            </linearGradient>
          </defs>
          <!-- Isometric Dark Packaging Box inside the P loop -->
          <polygon points="16,10 24,14.5 16,19 8,14.5" fill="#1C3147"/>
          <polygon points="8,14.5 16,19 16,28 8,23.5" fill="#0A1420"/>
          <polygon points="16,19 24,14.5 24,23.5 16,28" fill="#122133"/>
          <!-- Tape stripe across box top -->
          <polygon points="13.5,11.4 18.5,14.2 13.5,17 11,15.5" fill="#218BFF"/>
          <!-- Outer 3D P Ribbon -->
          <path d="M4 13.5 L15 20 L15 34 C15 36.5 11.8 38.2 9.5 36.8 L4.5 33.8 C4.2 33.6 4 33.2 4 32.8 V13.5 Z" fill="url(#pmBlueLeg-${uid})"/>
          <path d="M4 9.5 L14.5 3.4 C15.8 2.6 17.5 2.7 19 3.4 L26.5 7.2 C31.2 9.6 33 14 33 18 C33 23.2 28.5 26.8 22.8 26.8 L16 26.8 L16 22 L21.5 22 C24.8 22 26.8 19.6 26.8 16.8 C26.8 14.3 25 12.2 22.2 10.8 L15.5 7.4 L9.5 10.9 L4 9.5 Z" fill="url(#pmBlueTop-${uid})"/>
          <!-- Highlight fold edge -->
          <path d="M4 13.5 L15 20 L11 29.5 L4 33 V13.5 Z" fill="#46B8FF" opacity="0.28"/>
        </svg>
        <span style="font-size:21px;font-weight:600;letter-spacing:-0.02em;color:${textColor};line-height:1;">PackMe</span>
      </span>
    `;
  }

  const navIcons = {
    overview: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>`,
    production: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M12 7l4.5 2.6v5.2L12 17.4l-4.5-2.6V9.6L12 7z"/><path d="M12 12.2l4.5-2.6M12 12.2v5.2M12 12.2L7.5 9.6"/></svg>`,
    inventory: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h2l2.4 10h11l2-7H7"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/><rect x="10" y="3" width="6" height="5" rx="1"/></svg>`,
    orders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v4.5M12 3L4 7.5v9l8 4.5 3.5-2"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/><path d="M21 16h-6m0 0l2.5-2.5M15 16l2.5 2.5"/></svg>`,
    tasks: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h5M8 17h3"/><path d="M15.5 16.5l1.5 1.5 3-3"/></svg>`,
    quality: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
    team: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M16 14.2c2.4.4 4.5 2 4.5 4.8"/></svg>`,
    machines: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="8" rx="3"/><path d="M12 4v3M9.5 11h.01M14.5 11h.01M5 20c1.5-2.5 4-3.5 7-3.5s5.5 1 7 3.5"/></svg>`,
    suppliers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="13" height="10" rx="1.5"/><path d="M15 10h4l3 3v3h-7v-6z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
    reports: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><rect x="6" y="11" width="3" height="5" rx="0.6"/><rect x="11" y="7" width="3" height="9" rx="0.6"/><rect x="16" y="4" width="3" height="12" rx="0.6"/></svg>`,
    settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>`
  };

  const roleIcons = {
    'Sales Manager': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 18v-4M12 18V9M18 18V5"/></svg>`,
    'Admin': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="9" r="3"/><path d="M6.5 18.5c1.2-2.5 3.3-3.5 5.5-3.5s4.3 1 5.5 3.5"/></svg>`,
    'Marketing Manager': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 2.5 4.5 6 4.5 9.5L12 16l-4.5-3.5C7.5 9 9 5.5 12 3z"/><circle cx="12" cy="9.5" r="1.2"/><path d="M7.5 12.5L5 15v3l3-1.2M16.5 12.5L19 15v3l-3-1.2"/></svg>`,
    'Data Analyst': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15a4 4 0 0 0-1-7.8A5.5 5.5 0 0 0 6.5 9 3.5 3.5 0 0 0 7 16h11z"/><circle cx="12" cy="12" r="2.2"/></svg>`,
    'Customer Support': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="4" y="12" width="3" height="5" rx="1"/><rect x="17" y="12" width="3" height="5" rx="1"/><path d="M17 17c0 2-2 3-5 3"/></svg>`,
    'Others': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M9.5 9a2.7 2.7 0 0 1 5.2.9c0 1.8-2.7 2.3-2.7 4"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/></svg>`
  };

  const kpiIcons = {
    box: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3898EC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5M16 5.2l-8 4.5"/></svg>`,
    clipboard: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#8E75FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9.5 3.5h5v3h-5z"/><path d="M9.5 11h.01M12.5 11h2.5M9.5 15h.01M12.5 15h2.5"/></svg>`,
    efficiency: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18C95E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 8.5 12"/><path d="M12 8a4 4 0 1 0 3.8 5.2"/><path d="M12 3v5M20.5 15l-4.7-1.8"/></svg>`,
    defects: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EA4B2B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5L21 19.5H3L12 3.5z"/><path d="M12 9.5v4.5M12 16.8h.01"/></svg>`
  };

  const workOrderIcons = {
    amber: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><ellipse cx="9" cy="5.5" rx="5.5" ry="2.2" fill="#E38B2C"/><path d="M3.5 5.5v3c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2v-3" fill="#B86617"/><path d="M3.5 9.5v3c0 1.2 2.5 2.2 5.5 2.2" stroke="#E38B2C" stroke-width="1.6"/><circle cx="14.5" cy="14" r="3.5" fill="#C9741D"/><path d="M14.5 12.2v3.6m0 0l-1.3-1.2m1.3 1.2l1.3-1.2" stroke="#1E2225" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    blue: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="3" y="2.5" width="14" height="15" rx="2.5" fill="#4A7A9B"/><circle cx="10" cy="9.5" r="3.8" stroke="#1E2225" stroke-width="1.6"/><circle cx="10" cy="9.5" r="1.2" fill="#1E2225"/><path d="M7.2 14.5h3.5" stroke="#1E2225" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    coral: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="4" y="2.5" width="12" height="15" rx="2" fill="#B65B5B"/><rect x="6.5" y="5" width="7" height="5" rx="0.8" fill="#1E2225"/><path d="M6.5 14v2M9 14v2M11.5 14v2M14 14v2" stroke="#1E2225" stroke-width="1.3"/></svg>`,
    purple: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4.5 11L6.5 6.5h7l2 4.5v4.5h-11V11z" fill="#9D68BA"/><circle cx="6.8" cy="16" r="1.4" fill="#9D68BA"/><circle cx="13.2" cy="16" r="1.4" fill="#9D68BA"/><path d="M10.2 8.2l-1.5 2.3h2l-1.2 2.3" stroke="#1E2225" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const uiIcons = {
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18S18 15 18 8z"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
    arrowLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
    pencil: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`
  };

  /* Helper for isometric 3D cube in SVG illustrations */
  function isoCube(cx, cy, size, topC, leftC, rightC) {
    const dx = size * 0.866;
    const dy = size * 0.5;
    return `
      <polygon points="${cx},${cy - size} ${cx + dx},${cy - dy} ${cx},${cy} ${cx - dx},${cy - dy}" fill="${topC}"/>
      <polygon points="${cx - dx},${cy - dy} ${cx},${cy} ${cx},${cy + size} ${cx - dx},${cy + dy}" fill="${leftC}"/>
      <polygon points="${cx},${cy} ${cx + dx},${cy - dy} ${cx + dx},${cy + dy} ${cx},${cy + size}" fill="${rightC}"/>
    `;
  }

  const illustrations = {
    role: `
      <svg viewBox="0 0 460 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="onboarding-illustration" aria-hidden="true">
        <!-- Decorative triangles -->
        <polygon points="430,22 430,72 375,72" fill="#E85028"/>
        <polygon points="370,74 420,74 370,124" fill="#2FB344"/>
        <polygon points="18,225 56,225 56,265" fill="#3891E6"/>
        <polygon points="56,266 56,314 102,314" fill="#F4B41A"/>

        <!-- Floating packaging cubes top -->
        ${isoCube(176, 80, 18, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(216, 48, 18, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(258, 82, 18, '#FFD384', '#E59C47', '#F4B662')}

        <!-- Isometric Platform Legs -->
        <rect x="130" y="254" width="6" height="44" fill="#E5E7EB"/>
        <rect x="165" y="274" width="6" height="44" fill="#CBD5E1"/>
        <rect x="208" y="294" width="6" height="44" fill="#F3F4F6"/>
        <rect x="255" y="274" width="6" height="44" fill="#E5E7EB"/>
        <rect x="295" y="254" width="6" height="44" fill="#CBD5E1"/>

        <!-- Platform Base -->
        <polygon points="212,182 344,248 212,314 80,248" fill="#2E3642"/>
        <polygon points="80,248 212,314 212,322 80,256" fill="#E5E7EB"/>
        <polygon points="212,314 344,248 344,256 212,322" fill="#CBD5E1"/>
        <polygon points="80,245 212,311 212,314 80,248" fill="#F5B025"/>
        <polygon points="212,311 344,245 344,248 212,314" fill="#F5B025"/>

        <!-- Corner Cubes on Platform -->
        ${isoCube(140, 246, 19, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(284, 246, 19, '#FFD384', '#E59C47', '#F4B662')}

        <!-- Center Yellow Person with Blue Cap -->
        <polygon points="212,150 244,166 212,182 180,166" fill="#FFD166"/>
        <polygon points="180,166 212,182 212,248 180,232" fill="#F5B025"/>
        <polygon points="212,182 244,166 244,232 212,248" fill="#D9941A"/>
        <polygon points="222,190 237,183 237,204 222,211" fill="#77D0A0"/>
        <circle cx="212" cy="138" r="21" fill="#FFE0A3"/>
        <path d="M190 136c0-13 10-23 22-23s22 10 22 23c-14 4-30 4-44 0z" fill="#5D9BE0"/>
        <path d="M188 136h48c0 4-10 7-24 7s-24-3-24-7z" fill="#3C7DC4"/>

        <!-- Floating Status Cards Left & Right -->
        <g transform="translate(86, 130) skewY(24)">
          <rect x="0" y="0" width="52" height="40" rx="5" fill="#E8EFF7"/>
          <circle cx="14" cy="16" r="7" fill="#52B75B"/>
          <path d="M11 16l2 2 4-4" stroke="#1E2225" stroke-width="1.8" stroke-linecap="round"/>
          <rect x="26" y="13" width="18" height="3.5" rx="1.5" fill="#93A3B8"/>
          <rect x="26" y="20" width="14" height="3.5" rx="1.5" fill="#93A3B8"/>
        </g>
        <g transform="translate(290, 152) skewY(-24)">
          <rect x="0" y="0" width="56" height="40" rx="5" fill="#E8EFF7"/>
          <circle cx="15" cy="17" r="7" fill="#F5B025"/>
          <rect x="27" y="13" width="20" height="4" rx="1.5" fill="#4A90E2"/>
          <rect x="27" y="21" width="15" height="3.5" rx="1.5" fill="#93A3B8"/>
          <rect x="10" y="29" width="36" height="3.5" rx="1.5" fill="#F5B025"/>
        </g>
      </svg>
    `,
    company: `
      <svg viewBox="0 0 460 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="onboarding-illustration" aria-hidden="true">
        <!-- Floating cubes top left -->
        ${isoCube(105, 86, 20, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(154, 62, 20, '#FFD384', '#E59C47', '#F4B662')}

        <!-- Floating card top right -->
        <g transform="translate(342, 132) skewY(-26)">
          <rect x="0" y="0" width="66" height="48" rx="5" fill="#E8EFF7"/>
          <circle cx="17" cy="20" r="8" fill="#F5B025"/>
          <rect x="31" y="15" width="24" height="4.5" rx="1.5" fill="#4A90E2"/>
          <rect x="31" y="24" width="18" height="4" rx="1.5" fill="#93A3B8"/>
          <rect x="10" y="36" width="45" height="4" rx="1.5" fill="#F5B025"/>
        </g>

        <!-- Platform Legs -->
        <rect x="118" y="270" width="6" height="46" fill="#E5E7EB"/>
        <rect x="162" y="292" width="6" height="46" fill="#CBD5E1"/>
        <rect x="218" y="316" width="6" height="46" fill="#F3F4F6"/>
        <rect x="274" y="292" width="6" height="46" fill="#E5E7EB"/>
        <rect x="328" y="264" width="6" height="46" fill="#CBD5E1"/>

        <!-- Platform Base -->
        <polygon points="222,190 368,262 222,334 76,262" fill="#2E3642"/>
        <polygon points="76,262 222,334 222,342 76,270" fill="#E5E7EB"/>
        <polygon points="222,334 368,262 368,270 222,342" fill="#CBD5E1"/>
        <polygon points="76,259 222,331 222,334 76,262" fill="#F5B025"/>
        <polygon points="222,331 368,259 368,262 222,334" fill="#F5B025"/>

        <!-- Main Blue Factory/Office Building -->
        <polygon points="218,96 276,125 218,154 160,125" fill="#A6CBFA"/>
        <polygon points="160,125 218,154 218,268 160,239" fill="#6AA1E8"/>
        <polygon points="218,154 276,125 276,239 218,268" fill="#4B7FC7"/>

        <!-- Building Windows Left Face -->
        <polygon points="170,145 184,152 184,169 170,162" fill="#FFE082"/>
        <polygon points="193,156 207,163 207,180 193,173" fill="#B8D7FA"/>
        <polygon points="170,176 184,183 184,200 170,193" fill="#FFE082"/>
        <polygon points="193,187 207,194 207,211 193,204" fill="#7DE28B"/>
        <polygon points="170,208 184,215 184,232 170,225" fill="#FFE082"/>
        <polygon points="193,219 207,226 207,243 193,236" fill="#FFE082"/>

        <!-- Building Windows Right Face -->
        <polygon points="228,162 242,155 242,172 228,179" fill="#7DE28B"/>
        <polygon points="252,150 266,143 266,160 252,167" fill="#B8D7FA"/>
        <polygon points="228,194 242,187 242,204 228,211" fill="#7DE28B"/>
        <polygon points="252,182 266,175 266,192 252,199" fill="#B8D7FA"/>

        <!-- Rooftop Yellow Cube & Red Flag -->
        ${isoCube(218, 108, 22, '#FFD384', '#E59C47', '#F4B662')}
        <line x1="218" y1="86" x2="218" y2="38" stroke="#F8FAFC" stroke-width="2.5"/>
        <polygon points="218,38 250,49 218,60" fill="#DC352E"/>

        <!-- Attached White Loading Warehouse -->
        <polygon points="274,178 318,200 274,222 230,200" fill="#F8FAFC"/>
        <polygon points="230,200 274,222 274,284 230,262" fill="#E2E8F0"/>
        <polygon points="274,222 318,200 318,262 274,284" fill="#CBD5E1"/>
        <!-- Yellow Rolling Bay Door -->
        <polygon points="240,226 264,238 264,274 240,262" fill="#F5B025"/>
        <line x1="242" y1="238" x2="262" y2="248" stroke="#D98A15" stroke-width="1.5"/>
        <line x1="242" y1="248" x2="262" y2="258" stroke="#D98A15" stroke-width="1.5"/>
        <polygon points="286,232 306,222 306,242 286,252" fill="#7DE28B"/>

        <!-- Foreground Corner Cubes -->
        ${isoCube(134, 266, 20, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(176, 286, 20, '#FFD384', '#E59C47', '#F4B662')}
      </svg>
    `,
    team: `
      <svg viewBox="0 0 460 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="onboarding-illustration" aria-hidden="true">
        <!-- Floating cubes left and right -->
        ${isoCube(102, 118, 20, '#FFD384', '#E59C47', '#F4B662')}
        ${isoCube(380, 146, 20, '#FFD384', '#E59C47', '#F4B662')}

        <!-- Floating Invite Envelope -->
        <g transform="translate(182, 34) rotate(-28)">
          <rect x="0" y="24" width="84" height="54" rx="6" fill="#F1F5F9"/>
          <path d="M0 24l42 30 42-30" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5"/>
          <circle cx="42" cy="54" r="7" fill="#E85028"/>
        </g>
        <!-- Green + Badge on Envelope -->
        <circle cx="272" cy="48" r="11" fill="#77C87E"/>
        <path d="M272 43v10M267 48h10" stroke="#1C2127" stroke-width="2" stroke-linecap="round"/>

        <!-- Platform Legs -->
        <rect x="118" y="266" width="6" height="46" fill="#E5E7EB"/>
        <rect x="166" y="290" width="6" height="46" fill="#CBD5E1"/>
        <rect x="228" y="320" width="6" height="46" fill="#F3F4F6"/>
        <rect x="282" y="294" width="6" height="46" fill="#E5E7EB"/>
        <rect x="334" y="266" width="6" height="46" fill="#CBD5E1"/>

        <!-- Platform Base -->
        <polygon points="228,186 382,262 228,338 74,262" fill="#2E3642"/>
        <polygon points="74,262 228,338 228,346 74,270" fill="#E5E7EB"/>
        <polygon points="228,338 382,262 382,270 228,346" fill="#CBD5E1"/>
        <polygon points="74,259 228,335 228,338 74,262" fill="#F5B025"/>
        <polygon points="228,335 382,259 382,262 228,338" fill="#F5B025"/>

        <!-- Left Person (Yellow + Red Hat) -->
        <polygon points="168,162 204,180 168,198 132,180" fill="#FFD166"/>
        <polygon points="132,180 168,198 168,264 132,246" fill="#F5B025"/>
        <polygon points="168,198 204,180 204,246 168,264" fill="#D9941A"/>
        <polygon points="178,206 194,198 194,220 178,228" fill="#77D0A0"/>
        <circle cx="168" cy="148" r="22" fill="#FFE0A3"/>
        <path d="M146 146c0-13 10-23 22-23s22 10 22 23c-14 4-30 4-44 0z" fill="#E85028"/>

        <!-- Right Person (Blue + Green Hat) -->
        <polygon points="288,162 324,180 288,198 252,180" fill="#9BC8FA"/>
        <polygon points="252,180 288,198 288,264 252,246" fill="#6EA6E8"/>
        <polygon points="288,198 324,180 324,246 288,264" fill="#4C82C9"/>
        <polygon points="262,198 278,206 278,228 262,220" fill="#FFE082"/>
        <circle cx="288" cy="148" r="22" fill="#FFE0A3"/>
        <path d="M266 146c0-13 10-23 22-23s22 10 22 23c-14 4-30 4-44 0z" fill="#2FB344"/>

        <!-- Dotted Yellow Arrow from Envelope to Platform -->
        <line x1="232" y1="100" x2="232" y2="220" stroke="#F5B025" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round"/>
        <polygon points="224,218 240,218 232,232" fill="#F5B025"/>

        <!-- Dashed Green Placeholder New Teammate -->
        <ellipse cx="232" cy="252" rx="18" ry="12" stroke="#52B75B" stroke-width="2" stroke-dasharray="5 5"/>
        <ellipse cx="232" cy="280" rx="28" ry="18" stroke="#52B75B" stroke-width="2" stroke-dasharray="5 5"/>
        <circle cx="232" cy="284" r="14" fill="#52B75B"/>
        <path d="M232 277v14M225 284h14" stroke="#1C2127" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `
  };

  PackMe.icons = {
    logo: logo,
    nav: navIcons,
    role: roleIcons,
    kpi: kpiIcons,
    workOrder: workOrderIcons,
    ui: uiIcons,
    illustrations: illustrations
  };
})(window);
