/* DAVY INC. — global site behaviour
   nav toggle · copy buttons · enquiry form (mailto) · light scroll reveal · year */
(function () {
  'use strict';

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('open', !open);
      document.body.style.overflow = !open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- copy buttons ---------- */
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); resolve(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var from = btn.getAttribute('data-copy-from');
      var value = from ? (document.getElementById(from) || {}).value : btn.getAttribute('data-copy');
      if (!value) return;
      copy(value).then(function () {
        var label = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('done');
        setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove('done');
        }, 1800);
      }).catch(function () {
        btn.textContent = 'Press Ctrl/⌘ + C';
      });
    });
  });

  /* ---------- enquiry form → structured email ---------- */
  var form = document.getElementById('enquiry');
  if (form) {
    var status = document.getElementById('formStatus');
    var fallback = document.getElementById('formFallback');
    var briefText = document.getElementById('briefText');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || '').toString().trim(); };

      if (!get('company') || !get('name') || !get('message')) {
        if (status) status.textContent = 'Please add your company, your name and a short brief.';
        return;
      }
      if (get('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) {
        if (status) status.textContent = 'That email address does not look complete.';
        return;
      }

      var subject = 'OEM/ODM enquiry — ' + (get('company') || 'new brand');
      var lines = [
        'Company / brand:            ' + get('company'),
        'Name:                       ' + get('name'),
        'Email:                      ' + get('email'),
        'Country / market:           ' + get('country'),
        'Project:                    ' + get('project'),
        'Target quantity:            ' + get('quantity'),
        'Brief:                      ' + get('message')
      ];
      var body = 'Dear DAVY INC.,\n\n' +
        'We would like to discuss the following fragrance project.\n\n' +
        lines.join('\n') +
        '\n\nThank you,\n' + get('name') + (get('company') ? ' — ' + get('company') : '') + '\n\n' +
        '(Sent from the DAVY B2B site.)';

      var href = 'mailto:ceo@davy.kr?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      if (briefText) briefText.value = 'To: ceo@davy.kr\nSubject: ' + subject + '\n\n' + body;
      window.location.href = href;

      if (status) status.textContent = 'Opening your email app with this brief. If nothing opens, copy it below.';
      if (fallback) {
        fallback.hidden = false;
        setTimeout(function () {
          window.location.hash = 'contact';
        }, 60);
      }
    });
  }

  /* ---------- light scroll reveal (progressive enhancement) ---------- */
  var canReveal = 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canReveal) {
    var targets = document.querySelectorAll(
      '.section .display, .cards-3 .card, .products .product, .steps li, .proof-card, .sets .set, .split-facts, .quote, .spec-table, .contact-cards, .enquiry'
    );
    if (targets.length) {
      document.documentElement.classList.add('reveal-ready');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      targets.forEach(function (t) {
        t.classList.add('reveal');
        io.observe(t);
      });
    }
  }

  /* ---------- year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
