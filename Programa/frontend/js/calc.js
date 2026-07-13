// calc.js - calculadora usando math.js
// Genera botones básicos y científicos

const buttons = [
  "7","8","9","/","sin(","4","5","6","*","cos(","1","2","3","-","tan(","0",".","(",")","+",
  "pi","e","^","sqrt(","log(","abs(","ans"
];

function createCalcButtons() {
  const container = document.getElementById('calc-buttons');
  if (!container) return;
  buttons.forEach(b => {
    const btn = document.createElement('button');
    btn.textContent = b;
    btn.addEventListener('click', () => onBtnClick(b));
    container.appendChild(btn);
  });

  document.getElementById('btn-eval').addEventListener('click', evaluateExpression);
  document.getElementById('btn-clear').addEventListener('click', () => {
    document.getElementById('calc-display').value = '';
    document.getElementById('calc-result').textContent = '';
  });
}

let lastAns = null;

function onBtnClick(token) {
  const disp = document.getElementById('calc-display');
  if (!disp) return;
  if (token === 'ans') {
    disp.value += (lastAns !== null) ? String(lastAns) : '';
  } else {
    disp.value += token;
  }
}

function evaluateExpression() {
  const exp = document.getElementById('calc-display').value;
  const resultEl = document.getElementById('calc-result');
  resultEl.textContent = 'Calculando...';
  try {
    // usar math.js para evaluar (math es global por CDN)
    const scope = { pi: Math.PI, e: Math.E };
    const res = math.evaluate(exp, scope);
    lastAns = res;
    resultEl.textContent = 'Resultado: ' + res;
    // opcional: guardar historial si hay usuario
    trySaveHistory('calc', exp + ' = ' + res);
  } catch (e) {
    resultEl.textContent = 'Error: expresión inválida';
  }
}

async function trySaveHistory(type, content) {
  const raw = localStorage.getItem('precalc_user');
  if (!raw) return;
  const user = JSON.parse(raw);
  try {
    await fetch('http://localhost:3000/api/calc/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, type, content })
    });
  } catch (e) {
    // no crítico si falla
    console.warn('No se pudo guardar historial', e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  createCalcButtons();
});
