(function () {
  var $ = function (id) { return document.getElementById(id); };

  // --- Entrenadores ---
  var T = [
    {n:'Camilo', f:'entrenador.jpg', i:'fa-apple-alt', r:'Nutrición deportiva', d:'Planes de alimentación estructurados para optimizar tu rendimiento, ganar masa muscular o reducir tu porcentaje de grasa.', s:[['Plan','Personalizado'],['Enfoque','Composición corporal'],['Meta','Rendimiento']]},
    {n:'Santiago', f:'santiago.png', i:'fa-dumbbell', r:'Fuerza e hipertrofia', d:'Te ayuda a estructurar tus rutinas, dominar los levantamientos compuestos pesados y superar tus marcas.', s:[['Plan','Rutinas por objetivo'],['Enfoque','Básicos pesados'],['Meta','Nuevos récords']]},
    {n:'Anthony', f:'anthony.png', i:'fa-weight-hanging', r:'Fuerza funcional y biomecánica', d:'Aprende a levantar pesado con técnica estricta, previniendo lesiones y construyendo una base muscular sólida.', s:[['Plan','Técnica y movilidad'],['Enfoque','Biomecánica'],['Meta','Sin lesiones']]}
  ];
  var tabs = document.querySelectorAll('#trainer-tabs li');
  var stage = document.querySelector('.stage');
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

  // --- Animación al hacer scroll (si algo falla, todo queda visible) ---
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }
})();