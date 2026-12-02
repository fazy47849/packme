/* Interactive SVG Charts for Dashboard Overview & Reports — Exact Match to Figma Reference */
(function (global) {
  const PackMe = (global.PackMe = global.PackMe || {});

  /* 1. Product Overview Combo Bar + Line Chart */
  function renderProductOverviewChart(data) {
    const w = 480;
    const h = 195;
    const padL = 38;
    const padR = 14;
    const padT = 16;
    const padB = 18;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;
    const minVal = 10;
    const maxVal = 90;

    function yPos(val) {
      return padT + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;
    }

    const yTicks = [90, 70, 50, 30, 10];
    const gridHtml = yTicks
      .map(function (v) {
        const y = yPos(v).toFixed(1);
        return `
          <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#343B43" stroke-width="1"/>
          <text x="${padL - 10}" y="${Number(y) + 4}" text-anchor="end" fill="#8B95A1" font-size="11">$${v}</text>
        `;
      })
      .join('');

    const count = data.bars.length;
    const slotW = chartW / count;
    const barW = 24;
    const baseLineY = yPos(minVal);

    const barsHtml = data.bars
      .map(function (item, idx) {
        const cx = padL + slotW * idx + slotW / 2;
        const bx = (cx - barW / 2).toFixed(1);
        const by = yPos(item.bar).toFixed(1);
        const bh = Math.max(4, baseLineY - Number(by)).toFixed(1);
        return `
          <rect class="chart-bar-hit" x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="3" fill="${item.color}"
            data-tip="${item.label}: $${item.bar}k Output | Trend $${item.line}k"/>
        `;
      })
      .join('');

    // Build polyline matching reference peaks/valleys cleanly
    const linePts = data.bars.map(function (item, idx) {
      const cx = padL + slotW * idx + slotW / 2;
      const lx = idx === 0 ? padL + 8 : cx;
      return [lx, yPos(item.line)];
    });
    linePts.push([w - padR - 6, yPos(data.lineExtra || 10)]);

    const polyStr = linePts
      .map(function (p) {
        return p[0].toFixed(1) + ',' + p[1].toFixed(1);
      })
      .join(' ');

    const dotsHtml = linePts
      .map(function (p, i) {
        const label = i < data.bars.length ? data.bars[i].label + ': $' + data.bars[i].line + 'k' : 'Apr 28 Close: $10k';
        return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#47B8FF" opacity="0" class="chart-hit-dot" data-tip="${label}"/>`;
      })
      .join('');

    return `
      <div class="chart-svg-box" data-chart-container="true">
        <div class="chart-tooltip"></div>
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Product Overview Monthly Chart">
          ${gridHtml}
          ${barsHtml}
          <polyline points="${polyStr}" fill="none" stroke="#47B8FF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          ${dotsHtml}
        </svg>
      </div>
    `;
  }

  /* 2. Client Overview Multi-Segment Donut Ring */
  function renderClientDonut(clients) {
    const size = 166;
    const cx = size / 2;
    const cy = size / 2;
    const r = 64;
    const circ = 2 * Math.PI * r;
    const gapPx = 11;
    let offset = -circ * 0.14;

    const arcsHtml = clients.segments
      .map(function (seg) {
        const segLen = (seg.pct / 100) * circ;
        const drawLen = Math.max(4, segLen - gapPx);
        const dashOffset = -offset;
        offset += segLen;
        return `
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="15"
            stroke-linecap="round" stroke-dasharray="${drawLen.toFixed(2)} ${(circ - drawLen).toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"/>
        `;
      })
      .join('');

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Client Overview Donut Chart">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2B3137" stroke-width="15"/>
        ${arcsHtml}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="700">${clients.total}</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#9CA3AF" font-size="11">${clients.caption}</text>
      </svg>
    `;
  }

  /* 3. Production Summary Open-Bottom Radial Gauge */
  function renderRadialGauge(value, line1, line2, pct, color, fillStartAngle) {
    const size = 156;
    const cx = size / 2;
    const cy = size / 2 + 4;
    const r = 60;
    const circ = 2 * Math.PI * r;
    // Open bottom arc (259 degrees total sweep, gap centered at bottom)
    const arcFrac = 0.72;
    const totalArc = circ * arcFrac;
    const fillArc = totalArc * (pct / 100);
    const trackStart = 140;
    const arcStart = typeof fillStartAngle === 'number' ? fillStartAngle : trackStart;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${line1} ${line2}: ${value}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#5A6067" stroke-width="7.5" stroke-linecap="round"
          stroke-dasharray="${totalArc.toFixed(2)} ${circ.toFixed(2)}" transform="rotate(${trackStart} ${cx} ${cy})"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="7.5" stroke-linecap="round"
          stroke-dasharray="${fillArc.toFixed(2)} ${circ.toFixed(2)}" transform="rotate(${arcStart} ${cx} ${cy})"/>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="700">${value}</text>
        <text x="${cx}" y="${cy + 36}" text-anchor="middle" fill="#E5E7EB" font-size="14" font-weight="500">${line1}</text>
        <text x="${cx}" y="${cy + 54}" text-anchor="middle" fill="#E5E7EB" font-size="14" font-weight="500">${line2}</text>
      </svg>
    `;
  }

  /* 4. Revenue Overview Smooth Area Chart */
  function renderRevenueAreaChart(revData) {
    const w = 540;
    const h = 175;
    const padL = 38;
    const padR = 16;
    const padT = 16;
    const padB = 26;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;
    const minVal = 10;
    const maxVal = 90;

    function yPos(v) {
      return padT + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;
    }

    const yTicks = [90, 70, 50, 30, 10];
    const gridHtml = yTicks
      .map(function (v) {
        const y = yPos(v).toFixed(1);
        return `
          <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#343B43" stroke-width="1"/>
          <text x="${padL - 10}" y="${Number(y) + 4}" text-anchor="end" fill="#8B95A1" font-size="11">$${v}</text>
        `;
      })
      .join('');

    const pts = revData.points.map(function (pt, idx) {
      const x = padL + (idx / (revData.points.length - 1)) * chartW;
      const y = yPos(pt.y);
      return { x: x, y: y, label: pt.x, val: pt.y };
    });

    // Smooth cubic bezier path
    let linePath = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx1 = (p0.x + p1.x) / 2;
      const cx2 = (p0.x + p1.x) / 2;
      linePath += ` C ${cx1.toFixed(1)} ${p0.y.toFixed(1)}, ${cx2.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    const baseY = yPos(minVal).toFixed(1);
    const areaPath = linePath + ` L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;

    // Show peak markers matching reference
    const dotsHtml = pts
      .map(function (p, i) {
        const showVisible = i === 1 || i === 3 || i === 5 || i === 7;
        return `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${showVisible ? 4 : 4}"
            fill="${showVisible ? '#FFFFFF' : 'transparent'}" stroke="${showVisible ? '#4DB8FF' : 'none'}" stroke-width="1.5"
            class="chart-hit-dot" data-tip="${p.label}: $${p.val}k revenue"/>
        `;
      })
      .join('');

    const xTickPositions = [0.1, 0.34, 0.64, 0.91];
    const xTicksHtml = (revData.ticks || [])
      .map(function (t, i) {
        const x = padL + (xTickPositions[i] || (i + 1) / 5) * chartW;
        return `<text x="${x.toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="#8B95A1" font-size="11">${t}</text>`;
      })
      .join('');

    return `
      <div class="chart-svg-box" data-chart-container="true">
        <div class="chart-tooltip"></div>
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Revenue Overview Area Chart">
          <defs>
            <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0B4F9E" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#062247" stop-opacity="0.24"/>
            </linearGradient>
          </defs>
          ${gridHtml}
          <path d="${areaPath}" fill="url(#revAreaGrad)"/>
          <path d="${linePath}" fill="none" stroke="#4DB8FF" stroke-width="2.2" stroke-linecap="round"/>
          ${dotsHtml}
          ${xTicksHtml}
        </svg>
      </div>
    `;
  }

  /* Simple Horizontal Bar Chart for Reports Page */
  function renderSimpleBarReport(items, color) {
    const barColor = color || '#0B8BDC';
    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${items
          .map(function (it) {
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
                  <span style="color:#E5E7EB;">${PackMe.modals.escapeHtml(it.label)}</span>
                  <span style="color:#9CA3AF;font-weight:600;">${PackMe.modals.escapeHtml(it.valueLabel || it.pct + '%')}</span>
                </div>
                <div style="height:8px;border-radius:9999px;background:#2C333B;overflow:hidden;">
                  <div style="height:100%;width:${Math.min(100, Math.max(4, it.pct))}%;background:${it.color || barColor};border-radius:9999px;"></div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  /* Bind interactive hover tooltips for SVG charts */
  function bindChartTooltips(root) {
    (root || document).querySelectorAll('[data-chart-container="true"]').forEach(function (box) {
      const tip = box.querySelector('.chart-tooltip');
      if (!tip) return;
      box.querySelectorAll('[data-tip]').forEach(function (el) {
        el.style.cursor = 'pointer';
        el.addEventListener('mouseenter', function () {
          tip.textContent = el.getAttribute('data-tip');
          tip.classList.add('visible');
        });
        el.addEventListener('mousemove', function (e) {
          const rect = box.getBoundingClientRect();
          const left = Math.min(rect.width - 150, Math.max(8, e.clientX - rect.left + 10));
          const top = Math.max(4, e.clientY - rect.top - 32);
          tip.style.left = left + 'px';
          tip.style.top = top + 'px';
        });
        el.addEventListener('mouseleave', function () {
          tip.classList.remove('visible');
        });
      });
    });
  }

  PackMe.charts = {
    renderProductOverview: renderProductOverviewChart,
    renderClientDonut: renderClientDonut,
    renderRadialGauge: renderRadialGauge,
    renderRevenueArea: renderRevenueAreaChart,
    renderSimpleBarReport: renderSimpleBarReport,
    bindTooltips: bindChartTooltips
  };
})(window);
