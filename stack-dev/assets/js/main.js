(() => {
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const setGlowVars = (el, evt) => {
    const r = el.getBoundingClientRect();
    const x = ((evt.clientX - r.left) / r.width) * 100;
    const y = ((evt.clientY - r.top) / r.height) * 100;
    el.style.setProperty('--mx', `${clamp(x, 0, 100)}%`);
    el.style.setProperty('--my', `${clamp(y, 0, 100)}%`);
  };

  const smoothScroll = (targetId) => {
    const target = document.querySelector(targetId);
    if (!target) return;

    const nav = document.querySelector('.navbar');
    const offset = (nav?.offsetHeight || 0) + 10;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: 'smooth' });
  };

  const animateCounter = (el, to) => {
    const from = 0;
    const dur = 1200;
    const start = performance.now();

    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const val = Math.floor(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      el.textContent = String(val);
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const initTestimonials = () => {
    const card = document.getElementById('testimonialCard');
    if (!card) return;

    const testimonials = [
      {
        quote:
          '“The site looks premium, loads fast, and the neon-glass style is exactly what we needed for our brand.”',
        name: 'Ayesha Rahman',
        role: 'Marketing Lead'
      },
      {
        quote:
          '“Great communication, clean code, and a flawless responsive layout. Delivered ahead of schedule.”',
        name: 'Daniel Kim',
        role: 'Startup Founder'
      },
      {
        quote:
          '“Our landing page conversion rate improved after the redesign. The UI feels futuristic but still readable.”',
        name: 'Sara Ahmed',
        role: 'Product Manager'
      }
    ];

    let i = 0;
    let timer = null;

    const render = () => {
      const t = testimonials[i];
      card.innerHTML = `
        <div class="testimonial-quote">${t.quote}</div>
        <div class="testimonial-meta">
          <div class="testimonial-avatar" aria-hidden="true"></div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      `;
    };

    const next = () => {
      i = (i + 1) % testimonials.length;
      render();
    };

    const prev = () => {
      i = (i - 1 + testimonials.length) % testimonials.length;
      render();
    };

    const start = () => {
      stop();
      timer = window.setInterval(next, 6000);
    };

    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };

    document.getElementById('tNext')?.addEventListener('click', () => {
      next();
      start();
    });
    document.getElementById('tPrev')?.addEventListener('click', () => {
      prev();
      start();
    });

    card.addEventListener('mouseenter', stop);
    card.addEventListener('mouseleave', start);

    render();
    start();
  };

  const initFAQStyling = () => {
    const accordion = document.getElementById('faqAccordion');
    if (!accordion) return;

    accordion.addEventListener('show.bs.collapse', (evt) => {
      evt.target?.closest('.accordion-item')?.classList.add('is-open');
    });
    accordion.addEventListener('hide.bs.collapse', (evt) => {
      evt.target?.closest('.accordion-item')?.classList.remove('is-open');
    });
  };

  const initForm = () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        status.textContent = 'Please fill in all fields.';
        return;
      }

      status.textContent = 'Message sent! (Demo)';
      form.reset();
      window.setTimeout(() => {
        status.textContent = '';
      }, 3000);
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    document.querySelectorAll('[data-glow], .card-glass, .avatar').forEach((el) => {
      el.addEventListener('mousemove', (evt) => setGlowVars(el, evt));
    });

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        smoothScroll(href);

        const nav = document.getElementById('mainNav');
        if (nav?.classList.contains('show')) {
          const collapse = bootstrap.Collapse.getOrCreateInstance(nav);
          collapse.hide();
        }
      });
    });

    const counters = document.querySelectorAll('.counter');
    const bars = document.querySelectorAll('.progress-bar[data-progress]');

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;

          if (el.classList.contains('counter')) {
            const to = Number(el.getAttribute('data-count') || '0');
            animateCounter(el, to);
          }

          if (el.classList.contains('progress-bar')) {
            const to = Number(el.getAttribute('data-progress') || '0');
            el.style.width = `${clamp(to, 0, 100)}%`;
          }

          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((c) => io.observe(c));
    bars.forEach((b) => io.observe(b));

    initTestimonials();
    initFAQStyling();
    initForm();
  });
})();
