(function () {
  var da = document.documentElement.lang === "da";

  // Edit a project's header photos here. Its linked cards use the same list and crop.
  var projectHeaders = {
    "project-cultural-fusion-nights": [],
    "project-greener-homes": [
      {
        "src": "images/greener-homes/gh-potatoes.jpg",
        "en": "Volunteers laughing as they plant potatoes in a garden bed",
        "da": "Frivillige griner, mens de planter kartofler i et bed",
        "position": "50% 22%"
      }
    ],
    "project-repair-and-recycle": [
      {
        "src": "images/repair-and-recycle/header/bicycle-repair.webp",
        "position": "50% 49%"
      },
      {
        "src": "images/repair-and-recycle/header/mirror-restoration.webp",
        "position": "50% 45%"
      },
      {
        "src": "images/repair-and-recycle/header/measuring-a-panel.webp",
        "position": "50% 46%"
      }
    ],
    "project-unplugging-to-connect": [
      {
        "src": "images/unplugging-to-connect/elafonissos-3.jpg",
        "en": "Group walking on a hillside above the turquoise bay of Elafonissos",
        "da": "En gruppe går på en bakke over den turkise bugt ved Elafonissos"
      }
    ]
  };
  var siteRootUrl = new URL('../../', document.currentScript.src);

  function showProjectHeader(media, slug, isHeader) {
    var photos = projectHeaders[slug];
    if (!media || !photos || !photos.length) return;
    media.classList.toggle('repair-project-hero', photos.length === 3);
    var images = photos.map(function (photo, index) {
      var image = document.createElement('img');
      image.alt = isHeader ? (photo[da ? 'da' : 'en'] || '') : '';
      image.decoding = 'async';
      if (isHeader && index === Math.floor(photos.length / 2)) image.fetchPriority = 'high';
      if (!isHeader) image.loading = 'lazy';
      if (photo.position) image.style.objectPosition = photo.position;
      image.src = new URL(photo.src, siteRootUrl).href;
      return image;
    });
    media.replaceChildren.apply(media, images);
  }

  var pageSlug = location.pathname.split('/').pop().replace(/\.html$/, '');
  if (pageSlug.endsWith('-results')) pageSlug = pageSlug.slice(0, -8);
  showProjectHeader(document.querySelector('.pagehero__media'), pageSlug, true);
  document.querySelectorAll('a[href*="project-"]').forEach(function (link) {
    var media = link.querySelector('.frame, .panel__media');
    var slug = new URL(link.href).pathname.split('/').pop().replace(/\.html$/, '');
    showProjectHeader(media, slug, false);
  });

  var T = da ? {
    menu: "Menu", close: "Luk", fill: "Udfyld venligst dette felt.", mail: "Skriv venligst en gyldig e-mailadresse.",
    sending: "Sender…", ok: "Tak. Din besked er sendt.", bad: "Beskeden kunne ikke sendes. Skriv til os på kalimantzalimary@gmail.com."
  } : {
    menu: "Menu", close: "Close", fill: "Please fill in this field.", mail: "Please enter a valid email address.",
    sending: "Sending…", ok: "Thank you. Your message has been sent.", bad: "Your message could not be sent. Please email us at kalimantzalimary@gmail.com."
  };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* Header: turns solid once the opening image has scrolled away. */
  var head = document.querySelector('.head');
  function onScroll() {
    head.classList.toggle('solid', window.scrollY > window.innerHeight * 0.55);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Fullscreen menu: focus stays inside it, Escape closes it. */
  var burger = document.querySelector('.burger');
  var burgerText = burger.querySelector('.burger__t');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    head.classList.toggle('onmenu', open);
    document.body.classList.toggle('locked', open);
    burger.setAttribute('aria-expanded', String(open));
    burgerText.textContent = open ? T.close : T.menu;
    if (open) {
      var first = menu.querySelector('a');
      setTimeout(function () { first.focus({ preventScroll: true }); }, 80);
    }
  }
  burger.addEventListener('click', function () {
    var willOpen = !menu.classList.contains('open');
    setMenu(willOpen);
    if (!willOpen) burger.focus();
  });
  document.addEventListener('keydown', function (e) {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') { setMenu(false); burger.focus(); return; }
    if (e.key !== 'Tab') return;
    var items = [burger].concat(Array.prototype.slice.call(menu.querySelectorAll('a')));
    var i = items.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
  });

  /* Scroll reveals. */
  var rv = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* Parallax: large screens only, so phones stay light. */
  var layers = document.querySelectorAll('[data-parallax]');
  if (!reduced && layers.length && window.matchMedia('(min-width: 900px)').matches) {
    var ticking = false;
    var draw = function () {
      ticking = false;
      var vh = window.innerHeight;
      layers.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
        el.style.transform = 'translate3d(0,' + (p * -14).toFixed(2) + '%,0)';
      });
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(draw); }
    }, { passive: true });
    draw();
  }

  /* Page transition: colour wipe on links to other pages of this site. */
  if (!reduced) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var href = a.getAttribute('href');
      if (a.target || a.hasAttribute('download') || !/\.html(#.*)?$/.test(href) || /^[a-z]+:/i.test(href)) return;
      e.preventDefault();
      root.classList.add('leaving');
      setTimeout(function () { window.location.href = a.href; }, 340);
    });
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) root.classList.remove('leaving');
    });
  }

  /* Fullscreen gallery. */
  var shots = Array.prototype.slice.call(document.querySelectorAll('[data-full]'));
  var lb = document.getElementById('lightbox');
  if (shots.length && lb && lb.showModal) {
    var img = lb.querySelector('img');
    var cap = lb.querySelector('.lb__cap');
    var at = 0;
    var show = function (i) {
      at = (i + shots.length) % shots.length;
      var alt = shots[at].querySelector('img').alt;
      img.src = shots[at].getAttribute('data-full');
      img.alt = alt;
      cap.textContent = alt;
    };
    shots.forEach(function (b, i) {
      b.addEventListener('click', function () { show(i); lb.showModal(); });
    });
    lb.querySelector('[data-lb=close]').addEventListener('click', function () { lb.close(); });
    lb.querySelector('[data-lb=prev]').addEventListener('click', function () { show(at - 1); });
    lb.querySelector('[data-lb=next]').addEventListener('click', function () { show(at + 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    lb.addEventListener('close', function () { shots[at].focus(); });
    var startX = null;
    lb.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* Contact form: checks fields, then sends through Formspree without leaving the page. */
  var form = document.getElementById('contact-form');
  if (form) {
    var msg = document.getElementById('form-msg');
    var btn = form.querySelector('button[type=submit]');
    var check = function (el) {
      var err = document.getElementById(el.id + '-err');
      var text = '';
      if (el.validity.valueMissing) text = T.fill;
      else if (el.validity.typeMismatch) text = T.mail;
      el.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (err) err.textContent = text;
      return !text;
    };
    var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) check(el); });
    });
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = fields.filter(function (el) { return !check(el); });
      if (bad.length) { bad[0].focus(); return; }
      btn.disabled = true;
      msg.className = 'formmsg';
      msg.textContent = T.sending;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('send failed');
          form.reset();
          msg.className = 'formmsg ok';
          msg.textContent = T.ok;
        })
        .catch(function () {
          msg.className = 'formmsg bad';
          msg.textContent = T.bad;
        })
        .finally(function () { btn.disabled = false; });
    });
  }
})();
