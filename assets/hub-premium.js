/* Chef K hub premium layer: catalog filter/search, theme, font size, share, quick nav. */
(function () {
  'use strict';
  var html = document.documentElement;
  function store(k, v) { try { if (v === undefined) { return localStorage.getItem(k); } localStorage.setItem(k, v); } catch (e) { return null; } return null; }
  function toast(msg) {
    var el = document.getElementById('hubToast'); if (!el) { return; }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function copyText(text, okMsg) {
    function fb() {
      try { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.top = '-1000px'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); if (ok) { toast(okMsg); } } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fb); } else { fb(); }
  }
  /* theme */
  var THEME_KEY = 'ck_theme';
  function paintTheme(mode) {
    html.setAttribute('data-theme', mode);
    var dark = mode === 'dark';
    var b = document.getElementById('hubTheme'), ico = document.getElementById('hubThemeIco');
    if (ico) { ico.textContent = dark ? '☀️' : '🌙'; }
    if (b) { b.setAttribute('aria-pressed', dark ? 'true' : 'false'); }
  }
  var tb = document.getElementById('hubTheme');
  if (tb) { tb.addEventListener('click', function () { var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; store(THEME_KEY, next); paintTheme(next); }); }
  if (html.getAttribute('data-theme') !== 'dark' && html.getAttribute('data-theme') !== 'light') { paintTheme('light'); }

  /* font size */
  var FS = 1;
  try { var f = parseInt(store('ck_fs'), 10); if (!isNaN(f) && f >= 0 && f <= 4) { FS = f; } } catch (e) {}
  function paintFs() { html.setAttribute('data-fs', String(FS)); }
  var fd = document.getElementById('hubFontDec'), fi = document.getElementById('hubFontInc');
  if (fd) { fd.addEventListener('click', function () { if (FS > 0) { FS--; store('ck_fs', String(FS)); paintFs(); } }); }
  if (fi) { fi.addEventListener('click', function () { if (FS < 4) { FS++; store('ck_fs', String(FS)); paintFs(); } }); }
  paintFs();

  /* share */
  function shareUrl() {
    var url = location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () { copyText(url, (window.HUB_T && window.HUB_T['toast.copied']) || 'Link copied!'); }); }
    else { copyText(url, (window.HUB_T && window.HUB_T['toast.copied']) || 'Link copied!'); }
  }
  var sh = document.getElementById('hubShare'), qs = document.getElementById('hqnShare');
  if (sh) { sh.addEventListener('click', shareUrl); }
  if (qs) { qs.addEventListener('click', shareUrl); }

  /* back to top */
  var bt = document.getElementById('hubBackTop');
  if (bt) {
    bt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () { var y = window.pageYOffset || html.scrollTop || 0; bt.classList.toggle('show', y > 600); });
  }

  /* catalog filter + search */
  var grid = document.getElementById('catalogGrid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-card]'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cat-filter]'));
    var input = document.getElementById('catalogSearch');
    var count = document.getElementById('catalogCount');
    var empty = document.getElementById('catalogEmpty');
    var filter = 'all';
    var T = function (k, fb) { try { if (window.HUB_T && window.HUB_T[k]) { return window.HUB_T[k]; } } catch (e) {} return fb; };
    function apply() {
      var q = (input && input.value ? input.value : '').trim().toLowerCase();
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var lang = c.getAttribute('data-lang'), kind = c.getAttribute('data-kind'), budget = c.getAttribute('data-budget');
        var ok = true;
        if (filter === 'en') { ok = lang === 'en'; }
        else if (filter === 'ar') { ok = lang === 'ar'; }
        else if (filter === 'art') { ok = lang === 'art'; }
        else if (filter === 'budget') { ok = budget === '1'; }
        if (ok && q && (c.getAttribute('data-text') || '').indexOf(q) === -1) { ok = false; }
        c.hidden = !ok;
        if (ok) { shown++; }
      }
      if (count) { count.textContent = T('cat.showing', 'Showing {n} of 34 listings').replace('{n}', String(shown)); }
      if (empty) { empty.hidden = shown !== 0; }
    }
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('on'); });
        ch.classList.add('on');
        filter = ch.getAttribute('data-cat-filter');
        apply();
      });
    });
    if (input) { input.addEventListener('input', apply); }
    apply();
  }
})();
