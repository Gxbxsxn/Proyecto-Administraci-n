// graph.js - grafica f(x) usando math.js + Chart.js
let chart = null;

function sampleFunction(fnExpr, xmin, xmax, points=400) {
  const expr = math.parse(fnExpr);
  const code = expr.compile();
  const xs = [];
  const ys = [];
  const step = (xmax - xmin) / (points - 1);
  for (let i = 0; i < points; i++) {
    const x = xmin + i * step;
    let y;
    try {
      y = code.evaluate({ x, pi: Math.PI, e: Math.E });
      if (!isFinite(y)) y = null;
    } catch (e) {
      y = null;
    }
    xs.push(x);
    ys.push(y);
  }
  return { xs, ys };
}

function plotFunction(fnExpr, xmin, xmax) {
  const msg = document.getElementById('plot-msg');
  msg.textContent = 'Graficando...';
  try {
    const { xs, ys } = sampleFunction(fnExpr, xmin, xmax);

    // preparar dataset: Chart.js no acepta nulls en line dataset? acepta gaps con null
    const data = {
      labels: xs,
      datasets: [{
        label: `f(x) = ${fnExpr}`,
        data: ys,
        fill: false,
        borderWidth: 2,
        spanGaps: false,
      }]
    };

    const ctx = document.getElementById('plot-canvas').getContext('2d');
    if (chart) chart.destroy();
    chart = new Chart(ctx, {
      type: 'line',
      data,
      options: {
        parsing: false,
        normalized: true,
        scales: {
          x: { 
            type: 'linear',
            title: { display: true, text: 'x' },
            min: xmin,
            max: xmax
          },
          y: { title: { display: true, text: 'y' } }
        },
        elements: { point: { radius: 0 } },
        plugins: { legend: { display: true } }
      }
    });

    msg.textContent = '';
    // guardar historial
    trySaveHistory('graph', `f(x)=${fnExpr} [${xmin},${xmax}]`);
  } catch (e) {
    msg.textContent = 'Error al graficar: expresión inválida';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btn-plot');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const fn = document.getElementById('fn-input').value.trim();
    const xmin = parseFloat(document.getElementById('x-min').value);
    const xmax = parseFloat(document.getElementById('x-max').value);
    if (!fn) {
      document.getElementById('plot-msg').textContent = 'Escribe una función.';
      return;
    }
    if (isNaN(xmin) || isNaN(xmax) || xmin >= xmax) {
      document.getElementById('plot-msg').textContent = 'Rango inválido (xmin < xmax).';
      return;
    }
    plotFunction(fn, xmin, xmax);
  });
});
