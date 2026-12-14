'use strict';

// ============================================================
// CONFIGURACIÓN INICIAL
// ============================================================

// Datos de entrenadores
const trainers = [
  { id: 0, name: 'Camilo', file: 'entrenador.jpg', icon: 'fa-apple-alt',
    role: 'Nutrición deportiva',
    desc: 'Planes de alimentación estructurados para optimizar tu rendimiento, ganar masa muscular o reducir tu porcentaje de grasa.',
    stats: [
      { label: 'Plan', value: 'Personalizado' },
      { label: 'Enfoque', value: 'Composición corporal' },
      { label: 'Meta', value: 'Rendimiento' }
    ]
  },
  { id: 1, name: 'Santiago', file: 'santiago.png', icon: 'fa-dumbbell',
    role: 'Fuerza e hipertrofia',
    desc: 'Te ayuda a estructurar tus rutinas, dominar los levantamientos compuestos pesados y superar tus marcas.',
    stats: [
      { label: 'Plan', value: 'Rutinas por objetivo' },
      { label: 'Enfoque', value: 'Básicos pesados' },
      { label: 'Meta', value: 'Nuevos récords' }
    ]
  },
  { id: 2, name: 'Anthony', file: 'anthony.png', icon: 'fa-weight-hanging',
    role: 'Fuerza funcional y biomecánica',
    desc: 'Aprende a levantar pesado con técnica estricta, previniendo lesiones y construyendo una base muscular sólida.',
    stats: [
      { label: 'Plan', value: 'Técnica y movilidad' },
      { label: 'Enfoque', value: 'Biomecánica' },
      { label: 'Meta', value: 'Sin lesiones' }
    ]
  }
];

// ============================================================
// SELECTORES DE ELEMENTOS (cacheados)
// ============================================================

const $ = (id) => document.getElementById(id);

const elements = {
  calcForm: $('#calc'),
  cSexo: $('#c-sexo'),
  cEdad: $('#c-edad'),
  cPeso: $('#c-peso'),
  cAltura: $('#c-alt'),
  cActividad: $('#c-act'),
  cResultado: $('#c-res'),
  modalAdquirir: $('#modal-adquirir'),
  closeModal: $('#close-modal'),
  planSeleccionado: $('#plan-seleccionado-txt'),
  inputPlan: $('#input-plan'),
  formAdquirir: $('#form-adquirir'),
  modalExito: $('#modal-exito'),
  closeExito: $('#close-exito'),
  btnEntendido: $('#btn-entendido'),
  trainerTabs: document.querySelectorAll('.trainer-tabs li'),
  trainerStage: document.querySelector('.stage'),
  bgName: $('#t-bg'),
  tName: $('#t-name'),
  tRole: $('#t-role'),
  tDesc: $('#t-desc'),
  tStats: $('#t-stats'),
  tImage: $('#t-img'),
  tIcon: $('#t-icon'),
  revealElements: document.querySelectorAll('.reveal'),
  adquireButtons: document.querySelectorAll('.btn-adquirir')
};

// ============================================================
// FUNCIONALIDAD DE ENTRENADORES
// ============================================================
(function () {
  // --- Función auxiliar $ (debe ir primero para evitar ReferenceError) ---
  var $ = function (id) { return document.getElementById(id); };

  // --- Entrenadores ---
  var T = [
    {n:'Camilo', f:'entrenador.jpg', i:'fa-apple-alt', r:'Nutrición deportiva', d:'Planes de alimentación estructurados para optimizar tu rendimiento, ganar masa muscular o reducir tu porcentaje de grasa.', s:[['Plan','Personalizado'],['Enfoque','Composición corporal'],['Meta','Rendimiento']]},
    {n:'Santiago', f:'santiago.png', i:'fa-dumbbell', r:'Fuerza e hipertrofia', d:'Te ayuda a estructurar tus rutinas, dominar los levantamientos compuestos pesados y superar tus marcas.', s:[['Plan','Rutinas por objetivo'],['Enfoque','Básicos pesados'],['Meta','Nuevos récords']]},
    {n:'Anthony', f:'anthony.png', i:'fa-weight-hanging', r:'Fuerza funcional y biomecánica', d:'Aprende a levantar pesado con técnica estricta, previniendo lesiones y construyendo una base muscular sólida.', s:[['Plan','Técnica y movilidad'],['Enfoque','Biomecánica'],['Meta','Sin lesiones']]}
  ];

  // --- Elementos del DOM ---
  var tabs = document.querySelectorAll('#trainer-tabs li');
  var stage = document.querySelector('.stage');

  // --- Función: mostrar entrenador ---
  function showTrainer(k) {
    var t = T[k], img = $('t-img');
    if (!t || !img) return;
    tabs.forEach(function (li, j) { li.classList.toggle('active', j === k); });
    $('t-bg').textContent = t.n.toUpperCase();
    $('t-name').textContent = t.n;
    $('t-role').textContent = t.r;
    $('t-desc').textContent = t.d;
    $('t-icon').className = 'fas ' + t.i + ' photo-fallback';
    $('t-stats').innerHTML = t.s.map(function (x) { return '<div><span>' + x[0] + '</span><strong>' + x[1] + '</strong></div>'; }).join('');
    img.style.display = '';
    img.src = 'img/' + t.f;
    stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
  }

  tabs.forEach(function (li) { li.addEventListener('click', function () { showTrainer(+li.dataset.i); }); });
  showTrainer(0);

  // --- Calculadora (Mifflin-St Jeor) ---
  var calc = $('calc');
  if (calc) calc.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = +$('c-peso').value, a = +$('c-alt').value, ed = +$('c-edad').value, h = $('c-sexo').value === 'h';
    var m = Math.round((10 * p + 6.25 * a - 5 * ed + (h ? 5 : -161)) * $('c-act').value);
    $('c-res').innerHTML = '<div><span>Definir</span><strong>' + Math.round(m * 0.85) + '</strong></div><div class="hl"><span>Mantener</span><strong>' + m + '</strong></div><div><span>Ganar músculo</span><strong>' + Math.round(m * 1.1) + '</strong></div><small>kcal por día, estimado.</small>';
  });

  // --- Modal: abrir con plan seleccionado ---
  function openModal(planName) {
    var modal = $('modal-adquirir');
    var planTxt = $('plan-seleccionado-txt');
    var inputPlan = $('input-plan');

    planTxt.textContent = 'Plan seleccionado: ' + planName;
    inputPlan.value = planName;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  // --- Modal: cerrar ---
  function closeModalFn() {
    var modal = $('modal-adquirir');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // --- Modal éxito: cerrar ---
  function closeSuccessModal() {
    var modal = $('modal-exito');
    modal.style.display = 'none';
    document.body.style.overflow = '';
    $('form-adquirir').reset();
  }

  // --- Botón "Adquirir" de cada plan ---
  function handleAdquirirClick(e) {
    e.preventDefault();
    var btn = e.currentTarget;
    var card = btn.closest('.pricing-card');
    var planName = card.querySelector('h3').textContent;
    openModal(planName);
  }

  // --- Envío del formulario de inscripción (WhatsApp) ---
  function handleSubmit(e) {
    e.preventDefault();

    var nombre = $('nombre').value.trim();
    var documento = $('documento').value.trim();
    var plan = $('input-plan').value;

    if (!nombre || !documento) {
      alert('Por favor completa tu nombre y documento');
      return;
    }

    var mensaje = encodeURIComponent(
      'Hola IronMan Gym,\n\nQuiero inscribirme en el plan: ' + plan + '\n\nNombre: ' + nombre + '\nDocumento: ' + documento + '\n\nGracias'
    );

    window.open('https://wa.me/573208511467?text=' + mensaje, '_blank');

    // Mostrar modal de éxito
    var modalExito = $('modal-exito');
    modalExito.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  // --- Botones de adquirir ---
  var adquireButtons = document.querySelectorAll('.btn-adquirir');
  adquireButtons.forEach(function (btn) {
    btn.addEventListener('click', handleAdquirirClick);
  });

  // --- Cerrar modal de compra ---
  $('close-modal').addEventListener('click', closeModalFn);

  // --- Cerrar modal de éxito ---
  $('close-exito').addEventListener('click', closeSuccessModal);
  $('btn-entendido').addEventListener('click', closeSuccessModal);

  // --- Envío del formulario de inscripción ---
  $('form-adquirir').addEventListener('submit', handleSubmit);

  // --- Animación al hacer scroll ---
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  // --- Cerrar modales con tecla ESC ---
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('modal-adquirir').style.display === 'flex') closeModalFn();
      if ($('modal-exito').style.display === 'flex') closeSuccessModal();
    }
  });
})();