/* ═══════════════════════════════════════════
   AL-KARMA SPORT CLUB — app.js
   ═══════════════════════════════════════════ */

// ── Lenis smooth scroll ──────────────────────
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.25,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.9,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ── Hero entrance animations ─────────────────
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.1 });

  // Video stage rises and reveals — the big centrepiece
  tl.fromTo(
    '.hero-video-stage',
    { scale: 0.88, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.4, ease: 'power2.out' },
    0
  );

  // Glow blooms in behind the video
  tl.fromTo(
    '.video-glow',
    { opacity: 0 },
    { opacity: 1, duration: 1.6, ease: 'power2.out' },
    0.2
  );

  // Corner accents snap in
  tl.fromTo(
    '.video-corner',
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, stagger: 0.15, duration: 0.5, ease: 'back.out(1.5)' },
    0.9
  );

  // Club badge
  tl.fromTo(
    '.hero-badge',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
    0.6
  );

  // Heading lines stagger up
  tl.fromTo(
    '.hero-line',
    { y: 60, opacity: 0, skewY: 3 },
    { y: 0, opacity: 1, skewY: 0, stagger: 0.08, duration: 0.85, ease: 'power3.out' },
    0.75
  );

  // Tagline + CTAs
  tl.fromTo(
    '.hero-tagline, .hero-ctas',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out' },
    '-=0.3'
  );

  // Right stats
  tl.fromTo(
    '.hero-stat',
    { x: 24, opacity: 0 },
    { x: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out' },
    0.9
  );

  // Scroll cue
  tl.fromTo(
    '.scroll-cue',
    { opacity: 0 },
    { opacity: 1, duration: 0.7 },
    1.6
  );
}

// ── Generic scroll reveals ────────────────────
function initScrollReveals() {
  document.querySelectorAll('[data-reveal-scroll]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 45, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

// ── Team banner parallax ─────────────────────
function initBandParallax() {
  const img = document.querySelector('.band-img');
  if (!img) return;

  gsap.to(img, {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.band-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Reveal text
  gsap.fromTo(
    '.band-content > *',
    { y: 35, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.band-section',
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Stat counters ────────────────────────────
function initCounters() {
  document.querySelectorAll('.hero-stat-num').forEach((el) => {
    const original = el.textContent.trim();
    const numeric = parseFloat(original.replace(/[^0-9.]/g, ''));
    if (isNaN(numeric) || numeric < 10) return; // skip non-numeric like "#1"

    const suffix = original.replace(/[0-9.]/g, '');

    gsap.fromTo(
      { val: 0 },
      { val: numeric,
        duration: 2,
        ease: 'power1.out',
        onUpdate: function () {
          el.textContent =
            (Number.isInteger(numeric)
              ? Math.round(this.targets()[0].val)
              : this.targets()[0].val.toFixed(1)) + suffix;
        },
      }
    );
  });
}

// ── Match gallery stagger ────────────────────
function initMatchGallery() {
  gsap.fromTo(
    '.match-img-primary',
    { x: -50, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.match-inner',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.match-img-player',
    { x: -35, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      delay: 0.15,
      scrollTrigger: {
        trigger: '.match-inner',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.match-text > *',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.match-text',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Squad crest spin-in ──────────────────────
function initSquadCrest() {
  gsap.fromTo(
    '.squad-crest',
    { scale: 0.7, opacity: 0, rotation: -8 },
    {
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 1.3,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.squad-crest-wrap',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.squad-crest-glow',
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.squad-crest-wrap',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Player section slide-in ──────────────────
function initPlayerSection() {
  gsap.fromTo(
    '.split-inner--text-right .split-media',
    { x: -45, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.split-inner--text-right',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.split-inner--text-right .split-text > *',
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.85,
      ease: 'power3.out',
      delay: 0.2,
      scrollTrigger: {
        trigger: '.split-inner--text-right',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Community section ────────────────────────
function initCommunity() {
  gsap.fromTo(
    '.community-img-wrap',
    { x: -40, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.community-inner',
        start: 'top 83%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.community-text > *',
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.community-inner',
        start: 'top 83%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Header scroll state ──────────────────────
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  ScrollTrigger.create({
    start: 'top -80',
    onEnter: () => header.style.background = 'rgba(8,8,8,0.97)',
    onLeaveBack: () => header.style.background = '',
  });
}

// ── Hero video stage subtle parallax ────────
function initVideoParallax() {
  gsap.to('.hero-video-stage', {
    y: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
}

// ── Showcase video section ───────────────────
function initShowcase() {
  // Header reveal
  gsap.fromTo(
    '.showcase-header > *',
    { y: 35, opacity: 0 },
    {
      y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.video-showcase', start: 'top 82%', toggleActions: 'play none none none' },
    }
  );

  // Video stage scale-up reveal
  gsap.fromTo(
    '.showcase-stage',
    { scale: 0.9, opacity: 0 },
    {
      scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: '.showcase-stage', start: 'top 85%', toggleActions: 'play none none none' },
    }
  );

  // Glow blooms in
  gsap.fromTo(
    '.showcase-glow',
    { opacity: 0 },
    {
      opacity: 1, duration: 1.4, ease: 'power2.out',
      scrollTrigger: { trigger: '.showcase-stage', start: 'top 85%', toggleActions: 'play none none none' },
    }
  );
}

// ── Orange tint on stadium image reveal ──────
function initStadiumReveal() {
  gsap.fromTo(
    '.split-inner--text-left .split-media',
    { x: 45, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.split-inner--text-left',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );

  gsap.fromTo(
    '.split-inner--text-left .split-text > *',
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.split-inner--text-left',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Footer fade ──────────────────────────────
function initFooter() {
  gsap.fromTo(
    '.footer-inner > *',
    { y: 25, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.08,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.site-footer',
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    }
  );
}

// ── Init all ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  initScrollReveals();
  initBandParallax();
  initCounters();
  initMatchGallery();
  initShowcase();
  initSquadCrest();
  initPlayerSection();
  initCommunity();
  initHeaderScroll();
  initVideoParallax();
  initStadiumReveal();
  initFooter();

  // Refresh ScrollTrigger after fonts/images settle
  window.addEventListener('load', () => ScrollTrigger.refresh());
});
