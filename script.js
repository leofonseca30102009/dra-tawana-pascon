/* Dra. Tawana Pascon — script.js */
(function () {
  'use strict';

  /* ---------- Menu hambúrguer ---------- */
  var botao = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');

  function fecharMenu(devolverFoco) {
    nav.classList.remove('aberto');
    document.body.classList.remove('menu-aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
    if (devolverFoco) botao.focus();
  }

  function abrirMenu() {
    nav.classList.add('aberto');
    document.body.classList.add('menu-aberto');
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
    var primeiro = nav.querySelector('a');
    if (primeiro) primeiro.focus();
  }

  if (botao && nav) {
    botao.addEventListener('click', function () {
      if (botao.getAttribute('aria-expanded') === 'true') fecharMenu(false);
      else abrirMenu();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) fecharMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('aberto')) fecharMenu(true);
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) {
      if (m.matches) fecharMenu(false);
    });
  }

  /* ---------- Link ativo no menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__lista a'));
  var secoes = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && secoes.length) {
    var obsSecao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (ent) {
        if (!ent.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute('aria-current', a.getAttribute('href') === '#' + ent.target.id ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { obsSecao.observe(s); });
  }

  /* ---------- Revelação ao rolar ---------- */
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduzir && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anima');

    // Escalona elementos irmãos dentro do mesmo grupo
    var grupos = new Map();
    document.querySelectorAll('.revelar').forEach(function (el) {
      var pai = el.parentElement;
      var i = grupos.get(pai) || 0;
      el.style.setProperty('--atraso', Math.min(i * 80, 400) + 'ms');
      grupos.set(pai, i + 1);
    });

    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add('visivel');
          obs.unobserve(ent.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    document.querySelectorAll('.revelar').forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Borda do topo ao rolar ---------- */
  var topo = document.getElementById('topo');
  if (topo) {
    var aoRolar = function () { topo.classList.toggle('rolou', window.scrollY > 8); };
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
