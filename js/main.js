/* ===================================
   ASPIRATIONS BY SNEHA — Main JS
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. NAV — scroll state + hamburger
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // 2. HERO — subtle parallax + load animation
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    setTimeout(() => heroSection.classList.add('loaded'), 100);

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroImg = heroSection.querySelector('.hero__img');
      if (heroImg && scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(1) translateY(${scrollY * 0.25}px)`;
      }
    }, { passive: true });
  }

  // 3. SCROLL REVEAL — IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // 4. COUNTER ANIMATIONS
  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = el.hasAttribute('data-decimal');
    if (!target) return;

    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
    }, duration / steps);
  }

  const counterEls = document.querySelectorAll('[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => counterObserver.observe(el));

  // 5. PORTFOLIO FILTERS
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio__item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          requestAnimationFrame(() => {
            item.style.animation = 'fadeInUp 0.4s ease forwards';
          });
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 6. TESTIMONIALS CAROUSEL
  const track = document.getElementById('testiTrack');
  const cards = track ? track.querySelectorAll('.testi__card') : [];
  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  let currentIndex = 0;
  let autoInterval;

  if (cards.length && dotsContainer) {
    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testi__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    function goTo(index) {
      currentIndex = (index + cards.length) % cards.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dotsContainer.querySelectorAll('.testi__dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    function startAuto() {
      autoInterval = setInterval(() => goTo(currentIndex + 1), 5500);
    }

    function resetAuto() {
      clearInterval(autoInterval);
      startAuto();
    }

    prevBtn && prevBtn.addEventListener('click', () => { goTo(currentIndex - 1); resetAuto(); });
    nextBtn && nextBtn.addEventListener('click', () => { goTo(currentIndex + 1); resetAuto(); });

    // Touch/swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        resetAuto();
      }
    });

    startAuto();
  }

  // 7. STICKY CTA
  const stickyCta = document.getElementById('stickyCta');
  if (stickyCta) {
    window.addEventListener('scroll', () => {
      stickyCta.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
  }

  // 8. FORM SUBMISSION
  const form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('#name').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const projectType = form.querySelector('#projectType').value;

      if (!name || !phone || !projectType) {
        alert('Please fill in your name, phone number, and project type to continue.');
        return;
      }

      // Replace form with success message
      form.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem;">
          <div style="font-size: 3rem; margin-bottom: 1rem;">✦</div>
          <h4 style="font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: #181818; margin-bottom: 1rem; font-weight: 400;">Thank You, ${name}</h4>
          <p style="color: #767676; font-size: 0.95rem; line-height: 1.8; max-width: 340px; margin: 0 auto 1.5rem;">Your inquiry has been received. Sneha will personally reach out within 24 hours to begin your design journey.</p>
          <p style="font-family: 'Montserrat', sans-serif; font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: #C4A36A;">Aspirations by Sneha</p>
        </div>
      `;
    });
  }

  // 9. SMOOTH scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // 10. Add fadeInUp keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: none; }
    }
  `;
  document.head.appendChild(style);

});
