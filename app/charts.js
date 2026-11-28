// HomeLedger charts — small hand-built SVG charts, no library.
// Both builders take already-computed numbers from store.js and return
// an SVG string the views drop into the page.

export function weeklyBarChart(weeks, moneyFn) {
  const max = Math.max(...weeks.map((w) => w.total), 1);
  const width = 640;
  const height = 220;
  const baseline = 180;
  const barWidth = 92;
  const gap = (width - weeks.length * barWidth) / (weeks.length + 1);
  let bars = '';
  weeks.forEach((w, i) => {
    const h = Math.round((w.total / max) * 140);
    const x = Math.round(gap + i * (barWidth + gap));
    const y = baseline - h;
    bars += '<rect x="' + x + '" y="' + y + '" width="' + barWidth + '" height="' + h + '" rx="6" fill="#1e4d3b"></rect>';
    bars += '<text x="' + (x + barWidth / 2) + '" y="' + (y - 10) + '" text-anchor="middle" class="chart-value">' + moneyFn(w.total) + '</text>';
    bars += '<text x="' + (x + barWidth / 2) + '" y="' + (baseline + 24) + '" text-anchor="middle" class="chart-label">' + w.label + '</text>';
  });
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Spending by week bar chart" class="chart">' +
    '<line x1="0" y1="' + baseline + '" x2="' + width + '" y2="' + baseline + '" stroke="#d8cfba" stroke-width="2"></line>' + bars + '</svg>';
}

export function categoryShareChart(rows, moneyFn) {
  const total = rows.reduce((sum, r) => sum + r.spent, 0) || 1;
  const colors = ['#1e4d3b', '#b87333', '#4a7a5f', '#d9a05b', '#6b8f71', '#8a5a2b', '#2f6b4f', '#c98f4e', '#5d7a68'];
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let segments = '';
  rows.forEach((r, i) => {
    const share = r.spent / total;
    const len = share * circumference;
    segments += '<circle cx="90" cy="90" r="' + radius + '" fill="none" stroke="' + colors[i % colors.length] +
      '" stroke-width="30" stroke-dasharray="' + Math.max(len - 2, 0) + ' ' + circumference +
      '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 90 90)"></circle>';
    offset += len;
  });
  let legend = '';
  rows.forEach((r, i) => {
    const y = 24 + i * 20;
    const pct = Math.round((r.spent / total) * 100);
    legend += '<rect x="210" y="' + (y - 11) + '" width="12" height="12" rx="3" fill="' + colors[i % colors.length] + '"></rect>';
    legend += '<text x="230" y="' + y + '" class="chart-label">' + r.name + ' — ' + moneyFn(r.spent) + ' (' + pct + '%)</text>';
  });
  return '<svg viewBox="0 0 520 190" role="img" aria-label="Share of spending by category donut chart" class="chart">' +
    segments + legend + '</svg>';
}
