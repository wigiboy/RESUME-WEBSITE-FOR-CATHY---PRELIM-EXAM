/* ============================================
   CATHY DELA CRUZ — Shared JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- CUSTOM CURSOR ---- */
  const cursor = document.getElementById('cursor');
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  /* ---- PAGE TRANSITION ---- */
  const overlay = document.getElementById('page-overlay');

  // Exit animation on reveal
  overlay.classList.add('leaving');
  overlay.addEventListener('animationend', () => {
    overlay.classList.remove('leaving');
  });

  // Intercept nav links for transition
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return;
    if (link.hostname !== location.hostname) return;

    link.addEventListener('click', e => {
      e.preventDefault();
      overlay.classList.add('entering');
      overlay.addEventListener('animationend', () => {
        window.location.href = href;
      }, { once: true });
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* ---- ACTIVE NAV LINK ---- */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

  /* ---- MOBILE HAMBURGER ---- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(4px, 4px)' : '';
      spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
      spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(4px, -4px)' : '';
    });
  }

  /* ---- NUMBER COUNTER ANIMATION ---- */
  function animateCount(el) {
    const target = parseInt(el.dataset.count);
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  /* ---- MAGNETIC BUTTONS removed per user request ---- */

  /* ---- SPLIT TEXT HOVER (for headings with class .split-hover) ---- */
  document.querySelectorAll('.split-hover').forEach(el => {
    const text = el.textContent;
    el.innerHTML = text.split('').map(char =>
      char === ' ' ? '<span style="display:inline-block;width:0.3em"></span>' :
      `<span class="char" style="display:inline-block;transition:transform 0.3s,color 0.3s">${char}</span>`
    ).join('');

    el.addEventListener('mouseenter', () => {
      el.querySelectorAll('.char').forEach((c, i) => {
        c.style.transitionDelay = `${i * 0.02}s`;
        c.style.transform = `translateY(-4px)`;
        c.style.color = 'var(--gray-300)';
      });
    });
    el.addEventListener('mouseleave', () => {
      el.querySelectorAll('.char').forEach(c => {
        c.style.transform = '';
        c.style.color = '';
      });
    });
  });

});