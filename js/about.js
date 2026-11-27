(function () {
  const counters = Array.from(document.querySelectorAll("[data-counter]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function runCounter(element) {
    const target = Number(element.dataset.counter);
    if (!Number.isFinite(target)) return;
    if (reducedMotion) {
      element.textContent = target.toLocaleString();
      return;
    }

    const duration = 1500;
    const started = performance.now();
    function tick(now) {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      element.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  const stats = document.querySelector(".about-stats");
  if (stats && counters.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counters.forEach(runCounter);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.35 });
      observer.observe(stats);
    } else {
      counters.forEach(runCounter);
    }
  }

  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".about-story-photo img, .about-intro-image img, .editorial-photo img").forEach((image) => {
      gsap.fromTo(image, { yPercent: 3 }, {
        yPercent: -3,
        ease: "none",
        scrollTrigger: {
          trigger: image.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  }
})();
