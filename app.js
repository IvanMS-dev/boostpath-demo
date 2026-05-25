/* ============================================================
   BoostPath — Lógica de navegación e interactividad
   ============================================================ */

// ── Estado del test ─────────────────────────────────────────
let testCurrentQ = 0;
let testAnswered  = false;
let testScore     = { correct: 0, total: 0 };

// ── Estado del ejercicio ────────────────────────────────────
let ejSelected    = null;
let ejChecked     = false;
const EJ_CORRECT  = 0; // índice de la respuesta correcta


// ════════════════════════════════════════════════════════════
//  NAVEGACIÓN ENTRE PANTALLAS PRINCIPALES
// ════════════════════════════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }

  // Cuando se llega al test, cargamos la primera pregunta
  if (id === 'screen-test') {
    testCurrentQ = 0;
    testScore    = { correct: 0, total: 0 };
    renderTestQuestion();
  }

  // Cuando se llega a resultados, los renderizamos
  if (id === 'screen-resultados') {
    renderResults();
  }

  // Cuando se entra a la app, activamos el dashboard por defecto
  if (id === 'screen-app') {
    showAppSection('dashboard');
    renderPlan();
    renderBiblioteca();
    renderCalendar();
  }
}


// ════════════════════════════════════════════════════════════
//  NAVEGACIÓN DENTRO DE LA APP (sidebar)
// ════════════════════════════════════════════════════════════
function showAppSection(section) {
  // Ocultar todas las secciones
  document.querySelectorAll('.app-section').forEach(s => s.classList.remove('active'));

  // Desactivar todos los items del sidebar
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));

  // Activar sección y nav item
  const sectionEl = document.getElementById('section-' + section);
  const navEl     = document.getElementById('nav-' + section);

  if (sectionEl) sectionEl.classList.add('active');
  if (navEl)     navEl.classList.add('active');

  window.scrollTo(0, 0);
}


// ════════════════════════════════════════════════════════════
//  ONBOARDING — control de pasos
// ════════════════════════════════════════════════════════════
const OB_LABELS = [
  'Paso 1 de 3 · Datos básicos',
  'Paso 2 de 3 · Tu objetivo',
  'Paso 3 de 3 · Crear cuenta',
];

function obNextStep(step) {
  // Ocultar todos los pasos
  document.querySelectorAll('.ob-step').forEach(s => s.classList.remove('active'));

  // Mostrar el paso solicitado
  const target = document.getElementById('ob-step-' + step);
  if (target) target.classList.add('active');

  // Actualizar barra de progreso
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById('ob-dot-' + i);
    if (dot) dot.classList.toggle('done', i <= step);
  }

  // Actualizar etiqueta
  const label = document.getElementById('ob-step-label');
  if (label) label.textContent = OB_LABELS[step - 1];

  window.scrollTo(0, 0);
}


// ════════════════════════════════════════════════════════════
//  TAGS SELECCIONABLES (onboarding)
// ════════════════════════════════════════════════════════════
function toggleTag(el) {
  el.classList.toggle('selected');
}


// ════════════════════════════════════════════════════════════
//  TEST DE DIAGNÓSTICO
// ════════════════════════════════════════════════════════════
function renderTestQuestion() {
  const q = BP.test_questions[testCurrentQ];
  if (!q) return;

  testAnswered = false;

  // Actualizar cabecera
  document.getElementById('test-counter').textContent =
    `Pregunta ${testCurrentQ + 1} de ${BP.test_questions.length}`;
  document.getElementById('test-asig-badge').textContent = q.asignatura;
  document.getElementById('test-dif-badge').textContent  = q.dificultad + ' dificultad';

  const difBadge = document.getElementById('test-dif-badge');
  difBadge.className = 'badge';
  difBadge.classList.add(q.dificultad === 'Alta' ? 'badge-red' : 'badge-orange');

  document.getElementById('test-tema-label').textContent = 'Tema: ' + q.tema;
  document.getElementById('test-question').textContent   = q.pregunta;

  // Barra de progreso
  const pct = ((testCurrentQ + 1) / BP.test_questions.length) * 100;
  document.getElementById('test-progress-fill').style.width = pct + '%';

  // Opciones
  const optContainer = document.getElementById('test-options');
  const letters = ['A', 'B', 'C', 'D'];
  optContainer.innerHTML = q.opciones.map((op, i) => `
    <div class="test-option" onclick="selectTestOption(this, ${i})">
      <div class="opt-letter">${letters[i]}</div>
      <span>${op}</span>
    </div>
  `).join('');

  // Feedback oculto
  const fb = document.getElementById('test-feedback');
  fb.className = 'test-feedback';
  fb.textContent = '';

  // Botón siguiente
  const btn = document.getElementById('test-next-btn');
  btn.disabled = true;
  const isLast = testCurrentQ >= BP.test_questions.length - 1;
  btn.textContent = isLast ? 'Ver mis resultados →' : 'Siguiente pregunta →';
}

function selectTestOption(el, idx) {
  if (testAnswered) return;
  testAnswered = true;

  const q       = BP.test_questions[testCurrentQ];
  const isRight = idx === q.correcta;
  const options = document.querySelectorAll('#test-options .test-option');

  // Marcar opciones
  options.forEach((opt, i) => {
    if (i === q.correcta) opt.classList.add('correct');
    else if (i === idx && !isRight) opt.classList.add('wrong');
  });

  // Feedback
  const fb = document.getElementById('test-feedback');
  if (isRight) {
    testScore.correct++;
    fb.className = 'test-feedback correct show';
    fb.textContent = '✓ Correcto. ' + q.explicacion;
  } else {
    fb.className = 'test-feedback wrong show';
    fb.textContent = '✗ Incorrecto. ' + q.explicacion;
  }
  testScore.total++;

  // Activar botón
  document.getElementById('test-next-btn').disabled = false;
}

function testNext() {
  testCurrentQ++;
  if (testCurrentQ >= BP.test_questions.length) {
    showScreen('screen-resultados');
  } else {
    renderTestQuestion();
  }
}


// ════════════════════════════════════════════════════════════
//  RESULTADOS DEL DIAGNÓSTICO
// ════════════════════════════════════════════════════════════
function renderResults() {
  const d = BP.diagnostico;

  // Barras de asignaturas
  const barsEl = document.getElementById('results-bars');
  if (barsEl) {
    barsEl.innerHTML = d.asignaturas.map(a => `
      <div class="asig-bar-item">
        <div class="asig-bar-label">
          <span class="asig-name">${a.nombre}</span>
          <span class="asig-pct" style="color:${a.color}">${a.nivel}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${a.nivel}%;background:${a.color}"></div>
        </div>
      </div>
    `).join('');
  }

  // Fortalezas
  const fortEl = document.getElementById('results-fortalezas');
  if (fortEl) {
    fortEl.innerHTML = d.fortalezas.map(f =>
      `<span class="tag-item strong">${f}</span>`
    ).join('');
  }

  // Debilidades
  const debEl = document.getElementById('results-debilidades');
  if (debEl) {
    debEl.innerHTML = d.debilidades.map(f =>
      `<span class="tag-item weak">${f}</span>`
    ).join('');
  }

  // Insight
  const insEl = document.getElementById('results-insight-text');
  if (insEl) insEl.textContent = d.resumen;

  // Prioridades
  const priEl = document.getElementById('results-prioridades');
  if (priEl) {
    priEl.innerHTML = d.prioridades.map((p, i) => `
      <div style="display:flex;align-items:center;gap:12px;padding:12px 0;${i < d.prioridades.length - 1 ? 'border-bottom:1px solid var(--border)' : ''}">
        <div style="width:24px;height:24px;border-radius:50%;background:var(--blue-mid);color:white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${i + 1}</div>
        <span style="font-size:14px;font-weight:600;color:var(--text-mid)">${p}</span>
      </div>
    `).join('');
  }
}


// ════════════════════════════════════════════════════════════
//  PLAN DE ESTUDIO
// ════════════════════════════════════════════════════════════
const DIFF_BADGE = {
  'Alta':  '<span class="badge badge-red">Alta dificultad</span>',
  'Media': '<span class="badge badge-orange">Media dificultad</span>',
  'Baja':  '<span class="badge badge-blue">Baja dificultad</span>',
};
const STATE_BADGE = {
  'pendiente':    '<span class="badge badge-gray">Pendiente</span>',
  'en progreso':  '<span class="badge badge-blue">En progreso</span>',
  'completado':   '<span class="badge badge-green">Completado</span>',
};

const IA_TIPS = {
  'Derivadas — regla de la cadena': 'Este tema aparece en el 80% de los exámenes de Matemáticas de Madrid. Tu precisión actual es baja — prioridad máxima.',
  'Restauración borbónica':         'Tu diagnóstico muestra solo un 51% de precisión en este bloque. Es un tema de alto peso en el examen de Historia.',
  'Genética — Leyes de Mendel':     'Aparece todos los años en la convocatoria de Biología de Madrid. Tu nivel actual necesita refuerzo antes del simulacro.',
};

function renderPlan() {
  const container = document.getElementById('plan-week-container');
  if (!container) return;

  container.innerHTML = BP.plan_semana.map(day => {
    const tasks = day.tareas.map(t => {
      const tip = t.ia && IA_TIPS[t.tema]
        ? `<div class="ia-tip"><span class="ia-tip-icon">🤖</span><span>${IA_TIPS[t.tema]}</span></div>`
        : '';
      return `
        <div class="plan-task">
          <div class="plan-task-left">
            <div class="plan-task-subject">${t.asignatura.toUpperCase()}</div>
            <div class="plan-task-topic">${t.tema}</div>
            <div class="plan-task-meta">
              ${DIFF_BADGE[t.dificultad] || ''}
              ${STATE_BADGE[t.estado] || ''}
              <span class="badge badge-gray">⏱ ${t.duracion}</span>
              ${t.ia ? '<span class="badge badge-blue">Recomendado IA</span>' : ''}
            </div>
          </div>
          <div class="plan-task-right">
            <button class="btn btn-primary btn-sm" onclick="showAppSection('ejercicios')">Empezar</button>
          </div>
        </div>
        ${tip}
      `;
    }).join('');

    return `
      <div class="plan-day">
        <div class="plan-day-header">
          <span class="plan-day-label">📅 ${day.dia}</span>
          <span class="plan-day-count">${day.tareas.length} tarea${day.tareas.length !== 1 ? 's' : ''}</span>
        </div>
        <div class="plan-tasks">${tasks}</div>
      </div>
    `;
  }).join('<div class="divider"></div>');
}


// ════════════════════════════════════════════════════════════
//  EJERCICIOS
// ════════════════════════════════════════════════════════════
function selectEjOption(el, idx) {
  if (ejChecked) return;

  // Quitar selección previa
  document.querySelectorAll('#ej-options .ej-option').forEach(o => o.classList.remove('selected'));

  el.classList.add('selected');
  ejSelected = idx;

  // Activar botón de comprobar
  document.getElementById('ej-check-btn').disabled = false;
}

function checkEjercicio() {
  if (ejSelected === null || ejChecked) return;
  ejChecked = true;

  const isRight = ejSelected === EJ_CORRECT;
  const options  = document.querySelectorAll('#ej-options .ej-option');
  const letters  = ['A', 'B', 'C', 'D'];

  options.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === EJ_CORRECT) opt.classList.add('correct');
    else if (i === ejSelected && !isRight) opt.classList.add('wrong');
    opt.onclick = null;
  });

  const fb = document.getElementById('ej-feedback');
  const iaBtn = document.getElementById('ej-ia-btn');

  if (isRight) {
    fb.className = 'ej-feedback correct show';
    fb.innerHTML = `
      <div class="ej-feedback-title">✓ ¡Correcto!</div>
      <div class="ej-feedback-text">
        Muy bien. La integral de 4x³ es x⁴ + C. Aplicaste correctamente la regla de potencias.
        La derivada de x⁴ + C es 4x³, confirmando el resultado.
      </div>
    `;
    iaBtn.style.display = 'none';
  } else {
    fb.className = 'ej-feedback wrong show';
    fb.innerHTML = `
      <div class="ej-feedback-title">✗ Respuesta incorrecta</div>
      <div class="ej-feedback-text">
        La respuesta correcta es <strong>${BP.ejercicios[0].opciones[EJ_CORRECT]}</strong>.
        ${BP.ejercicios[0].explicacion_error}
      </div>
    `;
    iaBtn.style.display = 'inline-flex';
  }

  document.getElementById('ej-check-btn').disabled = true;
}


// ════════════════════════════════════════════════════════════
//  BIBLIOTECA DE EXÁMENES
// ════════════════════════════════════════════════════════════
const DIFF_CLASS = { 'Alta': 'badge-red', 'Media': 'badge-orange' };

function renderBiblioteca() {
  const container = document.getElementById('bib-table');
  if (!container) return;

  container.innerHTML = BP.examenes.map(e => `
    <div class="bib-row" onclick="alert('Descargando: ${e.asignatura} ${e.año} — ${e.comunidad}')">
      <div class="bib-row-left">
        <div class="bib-row-title">${e.asignatura} · ${e.comunidad} · ${e.año}</div>
        <div class="bib-row-meta">Temas: ${e.temas.join(', ')}</div>
      </div>
      <div class="bib-row-right">
        <span class="badge ${DIFF_CLASS[e.dificultad] || 'badge-gray'}">${e.dificultad} dificultad</span>
        <span class="bib-official">✓ Oficial</span>
        <button class="btn btn-primary btn-sm">Ver examen</button>
      </div>
    </div>
  `).join('');
}


// ════════════════════════════════════════════════════════════
//  CALENDARIO MAYO 2026
// ════════════════════════════════════════════════════════════
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  // Mayo 2026: el día 1 es viernes (índice 4 → 0=lun,1=mar,...,4=vie)
  const FIRST_DAY = 4; // viernes
  const DAYS_IN_MAY = 31;

  // Mapa de eventos: día → { tipo, texto }
  const eventMap = {};
  BP.eventos_calendario.forEach(ev => {
    if (!ev.mes_siguiente) eventMap[ev.dia] = ev;
  });

  let html = '';

  // Celdas vacías antes del día 1
  for (let i = 0; i < FIRST_DAY; i++) {
    html += '<div class="cal-cell empty"></div>';
  }

  // Días del mes
  for (let d = 1; d <= DAYS_IN_MAY; d++) {
    const ev = eventMap[d];
    let cls = 'cal-cell';
    let eventHtml = '';

    if (ev) {
      if (ev.tipo === 'hoy')        cls += ' today';
      else if (ev.tipo === 'completado') cls += ' done';
      else if (ev.tipo === 'simulacro')  cls += ' simulacro';
      eventHtml = `<div class="cal-event">${ev.texto}</div>`;
    }

    html += `
      <div class="${cls}">
        <div class="cal-day-num">${d}</div>
        ${eventHtml}
      </div>
    `;
  }

  // Celdas vacías al final para completar la última semana
  const totalCells = FIRST_DAY + DAYS_IN_MAY;
  const remainder  = totalCells % 7;
  if (remainder !== 0) {
    for (let i = 0; i < 7 - remainder; i++) {
      html += '<div class="cal-cell empty"></div>';
    }
  }

  grid.innerHTML = html;
}


// ════════════════════════════════════════════════════════════
//  INICIALIZACIÓN
// ════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Pantalla inicial: landing
  showScreen('screen-landing');

  // Inicializar el botón del test
  const testBtn = document.getElementById('test-next-btn');
  if (testBtn) testBtn.disabled = true;
});
