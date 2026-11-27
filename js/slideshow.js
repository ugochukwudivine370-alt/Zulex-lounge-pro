(function () {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const pagination = Array.from(document.querySelectorAll(".hero-pagination button"));
  const previous = document.querySelector(".hero-prev");
  const next = document.querySelector(".hero-next");
  if (!slides.length) return;

  let current = 0;
  let timer;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === current);
      const video = slide.querySelector("video");
      if (video) {
        if (slideIndex === current) video.play().catch(() => {});
        else video.pause();
      }
    });
    pagination.forEach((button, buttonIndex) => {
      button.classList.toggle("is-active", buttonIndex === current);
    });
  }

  function restartTimer() {
    window.clearInterval(timer);
    if (!reducedMotion) timer = window.setInterval(() => showSlide(current + 1), 6500);
  }

  previous?.addEventListener("click", () => { showSlide(current - 1); restartTimer(); });
  next?.addEventListener("click", () => { showSlide(current + 1); restartTimer(); });
  pagination.forEach((button) => {
    button.addEventListener("click", () => {
      showSlide(Number(button.dataset.slide));
      restartTimer();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearInterval(timer);
    else restartTimer();
  });

  showSlide(0);
  restartTimer();
})();
