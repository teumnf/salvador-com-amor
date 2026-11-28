(function () {
  'use strict';

  // Ano automático no rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Contador de tempo de existência (desde 01/06/2022), atualizado sozinho
  var tempo = document.getElementById('tempo');
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function atualizaTempo() {
    var h = new Date();
    var a = h.getFullYear() - 2022, m = h.getMonth() - 5, d = h.getDate() - 1;
    if (d < 0) { m--; d += new Date(h.getFullYear(), h.getMonth(), 0).getDate(); }
    if (m < 0) { a--; m += 12; }
    var txt = plural(m, 'mês', 'meses') + ' e ' + plural(d, 'dia', 'dias');
    if (tempo) tempo.textContent = 'Juntos há ' + plural(a, 'ano', 'anos') + ', ' + txt;
    var sa = document.getElementById('t-anos'), sr = document.getElementById('t-resto');
    if (sa) sa.textContent = plural(a, 'ano', 'anos');
    if (sr) sr.textContent = '+ ' + txt + ' de história';
  }
  atualizaTempo();
  setInterval(atualizaTempo, 60000);

  // Menu mobile
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.sr').textContent = open ? 'Fechar menu' : 'Abrir menu';
    menu.classList.toggle('open', open);
  }
  if (btn && menu) {
    btn.addEventListener('click', function () {
      setMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        btn.focus();
      }
    });
  }

  // Cópia da chave PIX (Clipboard API com fallback)
  var copiar = document.getElementById('copiar');
  var status = document.getElementById('status');
  var chave = document.getElementById('chave');
  var timer;
  function feedback(ok) {
    status.textContent = ok
      ? 'Chave PIX copiada. Obrigado por ajudar!'
      : 'Não foi possível copiar. Selecione a chave e copie manualmente.';
    if (ok) {
      copiar.textContent = 'Chave copiada';
      clearTimeout(timer);
      timer = setTimeout(function () { copiar.textContent = 'Copiar chave PIX'; }, 2500);
    }
  }
  function fallback() {
    var r = document.createRange();
    r.selectNodeContents(chave);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    feedback(ok);
  }
  if (copiar && chave) {
    copiar.addEventListener('click', function () {
      var texto = chave.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(function () { feedback(true); }, fallback);
      } else {
        fallback();
      }
    });
  }

  // QR Code do PIX: amplia ao tocar (só ativo quando a imagem for adicionada)
  var qrBtn = document.querySelector('.qr-open');
  if (qrBtn && typeof HTMLDialogElement === 'function') {
    var src = qrBtn.querySelector('img');
    var dlg = document.createElement('dialog');
    dlg.className = 'qr-dialog';
    dlg.setAttribute('aria-label', 'QR Code do PIX ampliado');
    var big = document.createElement('img');
    big.src = src.src; big.alt = src.alt;
    var fechar = document.createElement('button');
    fechar.type = 'button'; fechar.className = 'btn btn-red'; fechar.textContent = 'Fechar';
    dlg.appendChild(big); dlg.appendChild(fechar);
    document.body.appendChild(dlg);
    qrBtn.addEventListener('click', function () { dlg.showModal(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === fechar) dlg.close(); });
  }


  // Carrossel de fotos: troca a cada 5 s; pausa com mouse, foco, aba oculta ou fora da tela
  var car = document.getElementById('galeria');
  if (car) {
    var slides = [].slice.call(car.querySelectorAll('.slide'));
    var dots = [].slice.call(car.querySelectorAll('.c-dots button'));
    var toggle = car.querySelector('.c-toggle');
    var cur = 0, timer = null, hover = false, focused = false, visivel = true;
    var userPaused = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var show = function (n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle('is-active', k === cur);
        s.setAttribute('aria-hidden', String(k !== cur));
      });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
    };
    var parar = function () { clearInterval(timer); timer = null; };
    var rodar = function () {
      parar();
      if (!userPaused && !hover && !focused && visivel && !document.hidden) {
        timer = setInterval(function () { show(cur + 1); }, 5000);
      }
    };
    var rotulo = function () {
      toggle.classList.toggle('is-paused', userPaused);
      toggle.setAttribute('aria-label', userPaused ? 'Retomar a troca automática' : 'Pausar a troca automática');
    };
    var ir = function (n) { show(n); rodar(); };
    car.querySelector('.c-prev').addEventListener('click', function () { ir(cur - 1); });
    car.querySelector('.c-next').addEventListener('click', function () { ir(cur + 1); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { ir(k); }); });
    toggle.addEventListener('click', function () { userPaused = !userPaused; rotulo(); rodar(); });
    car.addEventListener('mouseenter', function () { hover = true; rodar(); });
    car.addEventListener('mouseleave', function () { hover = false; rodar(); });
    car.addEventListener('focusin', function () { focused = true; rodar(); });
    car.addEventListener('focusout', function () { focused = false; rodar(); });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') ir(cur - 1);
      if (e.key === 'ArrowRight') ir(cur + 1);
    });
    var x0 = null;
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) ir(cur + (dx < 0 ? 1 : -1));
    });
    document.addEventListener('visibilitychange', rodar);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visivel = en[0].isIntersecting; rodar(); }, { threshold: 0.25 }).observe(car);
    }
    rotulo();
    rodar();
  }

  // Fotos ainda não adicionadas: remove a imagem quebrada e mantém o fundo decorativo
  document.querySelectorAll('img.photo').forEach(function (img) {
    function drop() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener('error', drop);
  });
})();
