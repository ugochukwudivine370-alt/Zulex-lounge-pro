(function () {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.classList.toggle("active");
      mobileMenu.classList.toggle("active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        mobileMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }

  document.querySelectorAll(".nav-item > button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".nav-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const ambientVideos = Array.from(document.querySelectorAll(".ambient-video"));
  if (ambientVideos.length) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function playAmbientVideo(video) {
      if (video.dataset.inView !== "true") return;

      if (video.readyState < 1) {
        if (video.dataset.metadataPending === "true") return;
        video.dataset.metadataPending = "true";
        video.addEventListener("loadedmetadata", () => {
          delete video.dataset.metadataPending;
          playAmbientVideo(video);
        }, { once: true });
        video.load();
        return;
      }

      const clipStart = Number(video.dataset.clipStart || "0");
      const clipEnd = Number(video.dataset.clipEnd);
      if (
        !Number.isFinite(clipStart) ||
        !Number.isFinite(clipEnd) ||
        clipStart < 0 ||
        clipEnd <= clipStart ||
        clipEnd > video.duration
      ) {
        console.error("Invalid clip range for ambient video:", video.currentSrc || video.src);
        return;
      }

      const startPlayback = () => {
        if (video.dataset.inView !== "true" || reducedMotion.matches) return;
        const playback = video.play();
        if (playback) {
          playback.catch((error) => console.error("An ambient video could not start:", error));
        }
      };

      if (video.currentTime < clipStart || video.currentTime >= clipEnd) {
        video.addEventListener("seeked", startPlayback, { once: true });
        video.currentTime = clipStart;
      } else {
        startPlayback();
      }
    }

    ambientVideos.forEach((video) => {
      video.muted = true;
      video.addEventListener("timeupdate", () => {
        if (video.dataset.inView === "true" && video.currentTime >= Number(video.dataset.clipEnd)) {
          video.currentTime = Number(video.dataset.clipStart || "0");
        }
      });
      video.addEventListener("error", () => {
        console.error("An ambient video failed to load:", video.currentSrc || video.src);
      }, { once: true });
    });

    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          video.dataset.inView = String(entry.isIntersecting);
          if (entry.isIntersecting) playAmbientVideo(video);
          else video.pause();
        });
      }, { rootMargin: "150px 0px" });

      ambientVideos.forEach((video) => videoObserver.observe(video));
    } else {
      ambientVideos.forEach((video) => {
        video.dataset.inView = "true";
        playAmbientVideo(video);
      });
    }

    reducedMotion.addEventListener("change", (event) => {
      ambientVideos.forEach((video) => {
        if (event.matches) video.pause();
        else if (video.dataset.inView === "true") playAmbientVideo(video);
      });
    });
  }

  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!newsletterForm.reportValidity()) return;

      const email = document.getElementById("newsletterEmail").value.trim();
      const message = document.getElementById("newsletterMessage");
      window.ZulexWhatsApp.openChat(
        [
          "Hello ZULEX Club & Lounge,",
          "",
          "I would like to receive ZULEX news and updates.",
          `Email: ${email}`,
          "",
          "Thank you."
        ].join("\n"),
        message,
        "newsletter signup request"
      );
    });
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".parallax-image").forEach((image) => {
      gsap.to(image, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true }
      });
    });
  }
})();
