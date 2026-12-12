// =========================================================
// HUERTOS UI - Lógica Interactiva HCI
// =========================================================

function showToast(msg) {
  const toast = document.getElementById('system-toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// Accesibilidad persistente entre las 3 páginas
function toggleLargeText(btn) {
  const active = document.body.classList.toggle('large-text');
  if (btn) btn.setAttribute('aria-pressed', active);
  localStorage.setItem('huertos_large_text', active);
  showToast(active ? 'Texto ampliado activado (Aa+)' : 'Texto tamaño estándar');
}

function toggleHighContrast(btn) {
  const active = document.body.classList.toggle('high-contrast');
  if (btn) btn.setAttribute('aria-pressed', active);
  localStorage.setItem('huertos_high_contrast', active);
  showToast(active ? 'Modo Alto Contraste activado' : 'Contraste estándar activado');
}

document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('huertos_large_text') === 'true') {
    document.body.classList.add('large-text');
    const btn = document.getElementById('btn-a11y-text');
    if (btn) btn.setAttribute('aria-pressed', 'true');
  }
  if (localStorage.getItem('huertos_high_contrast') === 'true') {
    document.body.classList.add('high-contrast');
    const btn = document.getElementById('btn-a11y-contrast');
    if (btn) btn.setAttribute('aria-pressed', 'true');
  }
});

// Notificación superior derecha
function openNotificationDetail() {
  showToast('Huerto 001: Riego automático y revisión de humedad completados a las 08:15.');
}

// Botón Back
function goBackAction() {
  if (document.referrer && document.referrer.includes(window.location.host)) {
    window.history.back();
  } else {
    showToast('Regresando a la vista inicial de Huertos UI');
    window.location.href = 'index.html';
  }
}

// Búsqueda con micrófono
function activateVoiceSearch() {
  const input = document.getElementById('search-input');
  if (input) {
    input.value = 'Tomate Cherry riego rápido';
  }
  speakText('Buscando guía rápida para Tomate Cherry en Huertos UI.');
  showToast('Micrófono activo: "Tomate Cherry riego rápido"');
}

function handleSearchKey(e) {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) {
      showToast('Buscando en Huertos UI: ' + val);
    }
  }
}

// Dictado por voz (Web Speech API)
function speakText(text) {
  showToast('Dictado por voz activo...');
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);
  }
}

function readCurrentInfo() {
  const title = document.getElementById('info-title')?.textContent || '';
  const summaryBox = document.getElementById('summary-box');
  const isSummary = summaryBox && summaryBox.classList.contains('visible');
  const textToRead = isSummary
    ? title + '. ' + summaryBox.textContent
    : title + '. ' + (document.getElementById('info-body')?.textContent || '');
  speakText(textToRead);
}

// Modo Resumen (botón 1 debajo del texto)
function toggleSummaryMode(btn) {
  const box = document.getElementById('summary-box');
  if (!box) return;
  const open = box.classList.toggle('visible');
  if (btn) btn.classList.toggle('active-mode', open);
  showToast(open ? 'Modo Resumen activado (lectura en 15 segundos)' : 'Modo Resumen ocultado');
}

// =========================================================
// DATOS PÁGINA 1: Filtros de Huerta (Adultos tiempo reducido)
// =========================================================
const plantsData = {
  tomate: {
    breadcrumb: 'Inicio > Guías Rápidas > Tomate Cherry',
    badge: 'Cosecha en 60 días · Sol directo',
    title: 'Tomate Cherry en Maceta Urbana',
    body: 'El tomate cherry es ideal para balcones o terrazas con al menos 5 horas de sol directo. Utiliza una maceta de 20 litros con sustrato aireado y riega de forma regular sin mojar las hojas para evitar hongos.',
    bullets: [
      'Riego: Cada 2 días (mañana temprano).',
      'Luz solar: 5 a 6 horas diarias.',
      'Abono: Compost o humus de lombriz cada 15 días.'
    ],
    summary: 'Resumen exprés (15 seg): Maceta de 20L + 5h de sol + riego cada 2 días en la base. Cosecha lista cuando el fruto esté rojo brillante.',
    img: 'img/tomate.svg',
    caption: 'Tomate Cherry · Huerto 001 (Estado óptimo)'
  },
  albahaca: {
    breadcrumb: 'Inicio > Guías Rápidas > Albahaca Aromática',
    badge: 'Cosecha continua · Semi-sombra',
    title: 'Albahaca Aromática para Cocina',
    body: 'La albahaca crece muy rápido en ventanas iluminadas. Pellizca las flores apenas aparezcan para que la planta concentre su energía en producir hojas grandes y aromáticas durante todo el año.',
    bullets: [
      'Riego: Diario en verano, manteniendo humedad suave.',
      'Luz solar: 3 a 4 horas de sol suave.',
      'Tip clave: Podar las puntas cada semana.'
    ],
    summary: 'Resumen exprés (15 seg): Sol suave + sustrato siempre húmedo (sin encharcar) + cortar flores para multiplicar hojas.',
    img: 'img/albahaca.svg',
    caption: 'Albahaca · Ideal para cocina diaria'
  },
  lechuga: {
    breadcrumb: 'Inicio > Guías Rápidas > Lechuga Fresca',
    badge: 'Cosecha en 35 días · Fácil cuidado',
    title: 'Lechuga en Cajón de Cultivo',
    body: 'La lechuga tolera muy bien espacios con poca luz directa y temperaturas frescas. Puedes cosechar solo las hojas exteriores para que la planta siga creciendo varias semanas más.',
    bullets: [
      'Riego: Frecuente y ligero para evitar hojas amargas.',
      'Luz solar: 2 a 4 horas de sol indirecto.',
      'Espacio: 20 cm entre plantas.'
    ],
    summary: 'Resumen exprés (15 seg): Sombra parcial + riego frecuente + corta solo hojas externas para cosecha continua.',
    img: 'img/lechuga.svg',
    caption: 'Lechuga · Cosecha rápida sin esfuerzo'
  },
  riego: {
    breadcrumb: 'Inicio > Guías Rápidas > Riego Inteligente',
    badge: 'Ahorro de tiempo · Automatización',
    title: 'Plan de Riego Express para Huertos',
    body: 'Para personas con poco tiempo, el riego por goteo casero o autorriego reduce el mantenimiento a 5 minutos por semana. Comprueba la humedad introduciendo un dedo 3 cm en la tierra antes de regar.',
    bullets: [
      'Mejor horario: Entre 6:30 AM y 8:00 AM.',
      'Evitar: Regar al mediodía por evaporación rápida.',
      'Huerto 001: Programado cada 48 horas.'
    ],
    summary: 'Resumen exprés (15 seg): Riega temprano, revisa 3 cm de tierra húmeda y usa autorriego para ahorrar tiempo semanal.',
    img: 'img/paso.svg',
    caption: 'Sistema de Riego · Huerto 001'
  }
};

function selectPlantFilter(key, btn) {
  const data = plantsData[key];
  if (!data) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.getElementById('breadcrumb-text').textContent = data.breadcrumb;
  document.getElementById('info-badge').textContent = data.badge;
  document.getElementById('info-title').textContent = data.title;
  document.getElementById('info-body').textContent = data.body;

  const ul = document.getElementById('info-bullets');
  if (ul) {
    ul.innerHTML = data.bullets.map(item => `<li>${item}</li>`).join('');
  }
  const sum = document.getElementById('summary-box');
  if (sum) sum.textContent = data.summary;

  const img = document.getElementById('plant-image');
  if (img) {
    img.src = data.img;
    img.alt = data.title;
  }
  const cap = document.getElementById('plant-caption');
  if (cap) cap.textContent = data.caption;

  showToast('Filtro aplicado: ' + data.title);
}

// =========================================================
// DATOS PÁGINA 3: Paso 1, 2, 3, 4 y Recomendaciones
// =========================================================
const stepsData = [
  {
    id: 0,
    breadcrumb: 'Inicio > Paso a Paso > Paso 1: Preparación',
    badge: 'Paso 1 de 4 · Base del cultivo',
    title: 'Paso 1: Elige la maceta y prepara el sustrato',
    body: 'Comienza eligiendo una maceta con agujeros de drenaje en la base. Coloca una capa de 2 cm de piedras pequeñas o arcilla expandida al fondo y rellena con mezcla de tierra negra, compost y perlita.',
    bullets: [
      'Drenaje obligatorio para evitar pudrición de raíces.',
      'Proporción sugerida: 60% tierra, 30% compost, 10% perlita.',
      'Humedecer ligeramente la tierra antes de sembrar.'
    ],
    summary: 'Resumen Paso 1: Maceta con drenaje + 2 cm de piedritas + sustrato suelto y húmedo.',
    img: 'img/paso.svg',
    caption: 'Paso 1 · Preparación de sustrato'
  },
  {
    id: 1,
    breadcrumb: 'Inicio > Paso a Paso > Paso 2: Siembra',
    badge: 'Paso 2 de 4 · Siembra segura',
    title: 'Paso 2: Siembra a la profundidad correcta',
    body: 'Haz un pequeño hoyo con el dedo de aproximadamente el doble del tamaño de la semilla (1 a 2 cm para hortalizas comunes). Coloca 2 semillas por punto y cubre suavemente sin aplastar la tierra.',
    bullets: [
      'Profundidad ideal: 1 a 2 cm sin compactar.',
      'Etiqueta cada maceta con la fecha de siembra.',
      'Mantén el semillero protegido del viento fuerte.'
    ],
    summary: 'Resumen Paso 2: Hoyo de 1-2 cm, coloca 2 semillas, cubre suavemente y anota la fecha.',
    img: 'img/tomate.svg',
    caption: 'Paso 2 · Siembra en maceta'
  },
  {
    id: 2,
    breadcrumb: 'Inicio > Paso a Paso > Paso 3: Riego y Luz',
    badge: 'Paso 3 de 4 · Crecimiento activo',
    title: 'Paso 3: Riego constante y ubicación con sol',
    body: 'Durante los primeros 10 días, pulveriza agua suavemente para no desenterrar las semillas. Una vez que broten las primeras hojas verdes, ubica la maceta donde reciba entre 4 y 6 horas de luz solar.',
    bullets: [
      'Usa atomizador en etapa de germinación.',
      'Gira la maceta media vuelta cada semana para crecimiento recto.',
      'Verifica humedad cada mañana.'
    ],
    summary: 'Resumen Paso 3: Riego suave tipo lluvia + 4 a 6 horas de sol diario tras germinar.',
    img: 'img/albahaca.svg',
    caption: 'Paso 3 · Germinación y luz solar'
  },
  {
    id: 3,
    breadcrumb: 'Inicio > Paso a Paso > Paso 4: Cosecha',
    badge: 'Paso 4 de 4 · Cuidado y Cosecha',
    title: 'Paso 4: Mantenimiento semanal y cosecha',
    body: 'Retira hojas secas o amarillas con tijeras limpias y añade una cucharada de humus cada 15 días. Cosecha temprano por la mañana cuando las hojas y frutos conservan mayor frescura y sabor.',
    bullets: [
      'Revisa el envés de las hojas una vez por semana.',
      'Cosecha con tijera limpia sin arrancar la raíz.',
      'Registra tu avance en Huerto 001.'
    ],
    summary: 'Resumen Paso 4: Poda hojas secas, abona cada 15 días y cosecha por la mañana.',
    img: 'img/lechuga.svg',
    caption: 'Paso 4 · Cosecha saludable'
  },
  {
    id: 4,
    breadcrumb: 'Inicio > Paso a Paso > Recomendaciones Finales',
    badge: 'Recomendaciones · Prevención',
    title: 'Recomendaciones clave para tu huerto',
    body: 'Combina plantas aromáticas como albahaca junto a tomates para repeler plagas de forma natural. Evita el exceso de fertilizante químico y activa las alertas de Huertos UI para no olvidar ningún riego.',
    bullets: [
      'Asociación natural: Tomate + Albahaca reduce plagas.',
      'Control orgánico: Jabón potásico suave si ves pulgones.',
      'Usa el Chatbot IA si notas manchas en alguna hoja.'
    ],
    summary: 'Resumen Recomendaciones: Mezcla tomate con albahaca, usa control orgánico y apoya tu rutina con alertas.',
    img: 'img/tomate.svg',
    caption: 'Recomendaciones · Cultivo sostenible'
  }
];

let currentStepIndex = 0;

function selectStep(index) {
  currentStepIndex = Math.max(0, Math.min(stepsData.length - 1, index));
  const data = stepsData[currentStepIndex];

  document.querySelectorAll('.step-btn').forEach((b, idx) => {
    b.classList.toggle('active', idx === currentStepIndex);
  });

  document.getElementById('breadcrumb-text').textContent = data.breadcrumb;
  document.getElementById('info-badge').textContent = data.badge;
  document.getElementById('info-title').textContent = data.title;
  document.getElementById('info-body').textContent = data.body;

  const ul = document.getElementById('info-bullets');
  if (ul) ul.innerHTML = data.bullets.map(item => `<li>${item}</li>`).join('');

  const sum = document.getElementById('summary-box');
  if (sum) sum.textContent = data.summary;

  const img = document.getElementById('plant-image');
  if (img) {
    img.src = data.img;
    img.alt = data.title;
  }
  const cap = document.getElementById('plant-caption');
  if (cap) cap.textContent = data.caption;

  showToast('Mostrando: ' + data.title);
}

function stepPrevNext(delta) {
  selectStep(currentStepIndex + delta);
}

// =========================================================
// CHATBOT IA (Explicabilidad "¿Por qué?" + Control del usuario)
// =========================================================
function toggleChatbot() {
  const win = document.getElementById('chatbot-window');
  if (win) win.classList.toggle('open');
}

function toggleAiWhy() {
  const panel = document.getElementById('chat-ai-why');
  if (panel) panel.classList.toggle('open');
}

function handleAiChoice(choice) {
  const status = document.getElementById('chat-ai-status');
  if (choice === 'accept') {
    if (status) status.textContent = 'Decisión: Sugerencia aplicada al Huerto 001.';
    showToast('IA: Recordatorio de riego ajustado.');
  } else if (choice === 'modify') {
    if (status) status.textContent = 'Decisión: Editando horario manualmente (07:30 AM).';
    showToast('IA: Puedes personalizar el horario.');
  } else {
    if (status) status.textContent = 'Decisión: Sugerencia descartada. Sin cambios.';
    showToast('IA: Sugerencia descartada.');
  }
}

// =========================================================
// MODALES: AYUDA Y CONTÁCTENOS
// =========================================================
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}
