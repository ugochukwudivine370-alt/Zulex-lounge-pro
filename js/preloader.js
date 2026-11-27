(function () {
  const root = document.documentElement;
  const startedAt = performance.now();
  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
  const inertedElements = [];
  let previousAriaBusy = null;
  let finished = false;
  let fallbackTimer;

  root.classList.add("zulex-preloader-active");

  function setPageBusy() {
    if (!document.body) return;

    previousAriaBusy = document.body.getAttribute("aria-busy");
    document.body.setAttribute("aria-busy", "true");

    Array.from(document.body.children).forEach((element) => {
      if (element.id === "zulex-preloader" || !("inert" in element) || element.inert) return;
      element.inert = true;
      inertedElements.push(element);
    });
  }

  function restorePage() {
    const loader = document.getElementById("zulex-preloader");
    if (loader) loader.classList.add("is-leaving");

    const cleanup = () => {
      if (loader) loader.remove();
      inertedElements.forEach((element) => {
        element.inert = false;
      });

      if (document.body) {
        if (previousAriaBusy === null) document.body.removeAttribute("aria-busy");
        else document.body.setAttribute("aria-busy", previousAriaBusy);
      }

      root.classList.remove("zulex-preloader-active");
    };

    window.setTimeout(cleanup, prefersReducedMotion ? 0 : 500);
  }

  function finishLoading() {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);

    const minimumVisibleTime = prefersReducedMotion ? 0 : 820;
    const elapsed = performance.now() - startedAt;
    window.setTimeout(restorePage, Math.max(0, minimumVisibleTime - elapsed));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setPageBusy, { once: true });
  } else {
    setPageBusy();
  }

  window.addEventListener("load", finishLoading, { once: true });
  fallbackTimer = window.setTimeout(finishLoading, 12000);

  if (document.readyState === "complete") finishLoading();
})();
