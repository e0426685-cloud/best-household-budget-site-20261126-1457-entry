/* HomeLedger — hand-rolled SVG charts. No libraries, no network. */
(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Donut chart: slices = [{label, value, color}]. Returns SVG string. */
  function donut(slices, size) {
    size = size || 260;
    var cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
    var total = slices.reduce(function (a, s) { return a + s.value; }, 0) || 1;
    var start = -Math.PI / 2, parts = [], i, s, a0, a1, large, x0, y0, x1, y1;
    for (i = 0; i < slices.length; i++) {
      s = slices[i];
      if (s.value <= 0) continue;
      a0 = start;
      a1 = start + (s.value / total) * Math.PI * 2;
      large = (a1 - a0) > Math.PI ? 1 : 0;
      x0 = cx + r * Math.cos(a0); y0 = cy + r * Math.sin(a0);
      x1 = cx + r * Math.cos(a1); y1 = cy + r * Math.sin(a1);
      parts.push('<path d="M ' + cx + ' ' + cy + ' L ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' Z" fill="' + s.color + '" stroke="#fff" stroke-width="2"><title>' +
        esc(s.label) + ': $' + s.value.toFixed(0) + '</title></path>');
      start = a1;
    }
    var hole = '<circle cx="' + cx + '" cy="' + cy + '" r="' + inner + '" fill="#fff"/>';
    var label = '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" class="donut-total">$' +
      total.toLocaleString("en-US", { maximumFractionDigits: 0 }) + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-sub">spent in Nov</text>';
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category chart">' +
      parts.join("") + hole + label + '</svg>';
  }

  /* Vertical bar chart: bars = [{label, value, color}]. Returns SVG string. */
  function bars(bars, width, height) {
    width = width || 560; height = height || 240;
    var padL = 46, padB = 26, padT = 14;
    var max = Math.max.apply(null, bars.map(function (b) { return b.value; }).concat([1]));
    var bw = (width - padL - 12) / bars.length;
    var out = ['<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Monthly spending bar chart">'];
    var i, b, bh, x, y;
    for (i = 0; i <= 4; i++) {
      var gy = padT + (height - padB - padT) * (1 - i / 4);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - 8) + '" y2="' + gy.toFixed(1) + '" class="grid-line"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" class="axis-label">$' + Math.round(max * i / 4) + '</text>');
    }
    for (i = 0; i < bars.length; i++) {
      b = bars[i];
      bh = (height - padB - padT) * (b.value / max);
      x = padL + i * bw + bw * 0.18;
      y = height - padB - bh;
      out.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) +
        '" height="' + bh.toFixed(1) + '" rx="4" fill="' + (b.color || "#2e7d5b") + '"><title>' +
        esc(b.label) + ': $' + b.value.toFixed(0) + '</title></rect>');
      out.push('<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle" class="bar-value">$' + b.value.toLocaleString("en-US") + '</text>');
      out.push('<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" class="axis-label">' + esc(b.label) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  window.HL_CHARTS = { donut: donut, bars: bars };
})();
