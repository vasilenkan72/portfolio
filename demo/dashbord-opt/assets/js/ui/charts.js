// Chart.js helpers (global Chart from assets/vendor). Colors come from CSS tokens.
const live = new Map();
const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const RING = ['#7FAE1F', '#5F676C', '#C6F432', '#A4ACB0', '#3F6B0A', '#8FD0B4', '#B98A5E'];
const OTHER = '#C9CEC9';

function mount(id, canvas, config) {
  live.get(id)?.destroy();
  if (!window.Chart) return null;
  const c = new window.Chart(canvas, config);
  live.set(id, c);
  return c;
}

function baseOptions() {
  const text = cssVar('--muted'), grid = cssVar('--line');
  return {
    responsive: true, maintainAspectRatio: false, animation: false,
    plugins: { legend: { labels: { color: text, boxWidth: 10 } } },
    scales: {
      x: { ticks: { color: text, maxRotation: 0, autoSkip: true }, grid: { display: false } },
      y: { ticks: { color: text, callback: (v) => `${Math.round(v / 1000)} тыс.` }, grid: { color: grid } },
    },
  };
}

export function flowBars(id, canvas, points) {
  return mount(id, canvas, {
    type: 'bar',
    data: {
      labels: points.map((p) => p.label),
      datasets: [
        { label: 'Поступления', data: points.map((p) => p.inflow), backgroundColor: cssVar('--in'), borderRadius: 2 },
        { label: 'Выплаты', data: points.map((p) => p.outflow), backgroundColor: cssVar('--out'), borderRadius: 2 },
      ],
    },
    options: baseOptions(),
  });
}

// items: [{label, value}] sorted desc; tail beyond 6 merges into «Прочее».
export function ring(id, canvas, items) {
  const head = items.slice(0, 6);
  const rest = items.slice(6).reduce((s, i) => s + i.value, 0);
  if (rest > 0) head.push({ label: 'Прочее', value: rest });
  return mount(id, canvas, {
    type: 'doughnut',
    data: {
      labels: head.map((i) => i.label),
      datasets: [{ data: head.map((i) => i.value), backgroundColor: head.map((i, k) => (i.label === 'Прочее' ? OTHER : RING[k])), borderColor: cssVar('--surface'), borderWidth: 2 }],
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false, cutout: '62%',
      plugins: { legend: { position: 'bottom', labels: { color: cssVar('--muted'), boxWidth: 10, font: { size: 12 } } } },
    },
  });
}

// Daily forecast balance with the minimum reserve as a dashed line.
// Payment calendar: one bar per week (lowest balance of the week, the value the traffic light uses), coloured like the traffic light, reserve as a dashed line.
export function weekBars(id, canvas, weeks, reserve) {
  const color = { green: cssVar('--in'), yellow: cssVar('--yellow'), red: cssVar('--warn') };
  const opts = baseOptions();
  opts.plugins.legend.labels.generateLabels = () => [
    ['Норма', color.green], ['Ниже резерва', color.yellow], ['Разрыв', color.red], ['Неснижаемый остаток', cssVar('--muted')],
  ].map(([text, c]) => ({ text, fillStyle: c, strokeStyle: c, fontColor: cssVar('--muted'), lineWidth: 0 }));
  opts.plugins.legend.onClick = null;
  return mount(id, canvas, {
    type: 'bar',
    data: {
      labels: weeks.map((w) => `${w.from.slice(8)}.${w.from.slice(5, 7)}`),
      datasets: [
        { label: 'Самый низкий остаток за неделю', data: weeks.map((w) => Math.round(w.min)), backgroundColor: weeks.map((w) => color[w.level]), borderRadius: 4 },
        { type: 'line', label: 'Неснижаемый остаток', data: weeks.map(() => reserve), borderColor: cssVar('--muted'), borderDash: [6, 4], pointRadius: 0, borderWidth: 1.5 },
      ],
    },
    options: opts,
  });
}
