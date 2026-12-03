(function () {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const searchToggle = document.querySelector(".site-search-toggle");
  const searchPanel = document.getElementById("siteSearch");
  const searchInput = document.getElementById("siteSearchInput");
  const searchStatus = document.getElementById("siteSearchStatus");
  const searchResults = document.getElementById("siteSearchResults");

  const searchablePages = [
    { label: "Home", href: "index.html", keywords: ["welcome", "homepage"] },
    { label: "About", href: "about.html", keywords: ["story", "our story", "about us"] },
    { label: "Menu", href: "menu.html", keywords: ["restaurant", "food", "dining"] },
    { label: "Experiences", href: "experiences.html", keywords: ["experience", "lounge"] },
    { label: "Events", href: "events.html", keywords: ["event", "what's on", "private events", "entertainment", "club"] },
    { label: "Gallery", href: "gallery.html", keywords: ["photos", "pictures", "images"] },
    { label: "Contact", href: "contact.html", keywords: ["contact us", "location", "directions"] }
  ];

  if (searchToggle && searchPanel && searchInput && searchStatus && searchResults) {
    function findPages(query) {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      if (!normalizedQuery) return [];

      return searchablePages.filter((page) =>
        [page.label, ...page.keywords].some((term) => {
          const normalizedTerm = term.toLocaleLowerCase();
          return normalizedTerm.includes(normalizedQuery) || normalizedQuery.includes(normalizedTerm);
        })
      );
    }

    function updateSearchResults() {
      const query = searchInput.value.trim();
      const matches = findPages(query);
      searchResults.replaceChildren();

      if (!query) {
        searchStatus.textContent = "Type a page name or keyword.";
        return matches;
      }

      if (!matches.length) {
        searchStatus.textContent = `No pages found for "${query}".`;
        return matches;
      }

      searchStatus.textContent = `${matches.length} ${matches.length === 1 ? "page" : "pages"} found.`;
      matches.forEach((page) => {
        const link = document.createElement("a");
        link.className = "site-search-result";
        link.href = page.href;
        link.textContent = page.label;
        searchResults.append(link);
      });

      return matches;
    }

    searchToggle.addEventListener("click", () => {
      const open = searchPanel.hidden;
      searchPanel.hidden = !open;
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        searchInput.focus();
        updateSearchResults();
      }
    });

    searchInput.addEventListener("input", updateSearchResults);
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        searchPanel.hidden = true;
        searchToggle.setAttribute("aria-expanded", "false");
        searchToggle.focus();
      }
    });

    searchPanel.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim();
      const matches = updateSearchResults();
      if (!query) {
        searchStatus.textContent = "Enter a page name or keyword to search.";
        searchInput.focus();
        return;
      }
      if (!matches.length) return;

      const normalizedQuery = query.toLocaleLowerCase();
      const exactMatch = matches.find((page) =>
        [page.label, ...page.keywords].some((term) => term.toLocaleLowerCase() === normalizedQuery)
      );
      window.location.href = (exactMatch || matches[0]).href;
    });

    document.addEventListener("click", (event) => {
      if (!searchPanel.hidden && !searchPanel.contains(event.target) && !searchToggle.contains(event.target)) {
        searchPanel.hidden = true;
        searchToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (menuToggle && mobileMenu) {
    function setMobileMenuOpen(open) {
      menuToggle.classList.toggle("active", open);
      mobileMenu.classList.toggle("active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    }

    menuToggle.addEventListener("click", () => {
      setMobileMenuOpen(!mobileMenu.classList.contains("active"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("active")) {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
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
          "I would like to ask about receiving ZULEX news and updates.",
          `Email: ${email}`,
          "",
          "Thank you."
        ].join("\n"),
        message,
        "updates request"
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
