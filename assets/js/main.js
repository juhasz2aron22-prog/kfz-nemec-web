// ===== Sticky header: transparent over hero only, solid elsewhere =====
const header = document.getElementById('siteHeader');
if (header) {
  if (document.querySelector('.hero')) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  } else {
    header.classList.add('scrolled');
  }
}

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// ===== Scroll reveal =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + 'ms';
  revealObserver.observe(el);
});

// ===== Count-up stats =====
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const statsBox = document.getElementById('stats');
if (statsBox) {
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      statObserver.unobserve(e.target);
      e.target.querySelectorAll('.num').forEach(num => {
        const target = +num.dataset.target;
        if (reduceMotion) { num.textContent = target; return; }
        const start = performance.now(), dur = 1200;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          num.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    });
  }, { threshold: 0.4 });
  statObserver.observe(statsBox);
}

// ===== FAQ accordion: nur eins gleichzeitig offen + FAQPage JSON-LD =====
const faqList = document.getElementById('faqList');
if (faqList) {
  const items = [...faqList.querySelectorAll('.faq-item')];
  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) items.forEach(o => { if (o !== item) o.open = false; });
    });
  });
  // Build FAQPage structured data from the visible Q&A so it always matches
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(it => ({
      '@type': 'Question',
      name: it.querySelector('summary').textContent.trim(),
      acceptedAnswer: { '@type': 'Answer', text: it.querySelector('.faq-answer').textContent.trim() }
    }))
  };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(faqLd);
  document.head.appendChild(s);
}

// ===== Click-to-load Google Map (DSGVO-freundlich) =====
const mapConsent = document.getElementById('mapConsent');
if (mapConsent) {
  mapConsent.addEventListener('click', () => {
    const wrap = document.getElementById('mapWrap');
    const iframe = document.createElement('iframe');
    iframe.title = 'Standort KFZ-Nemec, Schuhmeierplatz 4, 1160 Wien';
    iframe.src = wrap.dataset.map;
    iframe.loading = 'lazy';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    wrap.innerHTML = '';
    wrap.appendChild(iframe);
  });
}
