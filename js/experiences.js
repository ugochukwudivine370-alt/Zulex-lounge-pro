(function () {
  const galleryPhotos = [
    {
      category: "Dining",
      caption: "Fresh from the kitchen",
      alt: "A colourful dish made with fresh seasonal ingredients",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=88",
      layout: "gallery-landscape"
    },
    {
      category: "Dining",
      caption: "Made to be shared",
      alt: "A pasta dish arranged with fresh herbs",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=88",
      layout: "gallery-portrait"
    },
    {
      category: "Entertainment",
      caption: "An evening in the moment",
      alt: "An event space filled with warm performance lighting",
      image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=88",
      layout: ""
    },
    {
      category: "Celebrations",
      caption: "Gathered for something special",
      alt: "A celebration gathering beneath soft event lighting",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=88",
      layout: ""
    },
    {
      category: "Social",
      caption: "Good company at ZULEX",
      alt: "Guests sharing a relaxed social occasion",
      image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1100&q=88",
      layout: "gallery-landscape"
    },
    {
      category: "Spaces",
      caption: "A room made to welcome",
      alt: "An elegant interior prepared for a special occasion",
      image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=88",
      layout: "gallery-portrait"
    }
  ];

  const galleryGrid = document.getElementById("experienceGalleryGrid");
  const lightbox = document.getElementById("experienceLightbox");
  const lightboxImage = lightbox.querySelector(".experience-lightbox-image");
  const lightboxCategory = lightbox.querySelector(".experience-lightbox-category");
  const lightboxCaption = lightbox.querySelector(".experience-lightbox-caption");
  const closeButton = lightbox.querySelector(".experience-lightbox-close");
  let activeImageIndex = 0;
  let lastImageTrigger = null;

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderGallery() {
    const fragment = document.createDocumentFragment();
    galleryPhotos.forEach((photo, index) => {
      const button = makeElement("button", `experience-gallery-item ${photo.layout} reveal is-visible`.trim());
      button.type = "button";
      button.dataset.galleryIndex = String(index);
      button.setAttribute("aria-label", `View ${photo.category.toLowerCase()} photograph: ${photo.caption}`);

      const image = makeElement("img");
      image.src = photo.image;
      image.alt = photo.alt;
      image.loading = "lazy";

      const caption = makeElement("span", "experience-gallery-caption");
      const copy = makeElement("span");
      copy.append(makeElement("small", "", photo.category), makeElement("strong", "", photo.caption));
      caption.append(copy, makeElement("span", "", "↗"));
      caption.lastElementChild.setAttribute("aria-hidden", "true");
      button.append(image, caption);
      fragment.appendChild(button);
    });
    galleryGrid.replaceChildren(fragment);
  }

  function renderLightboxImage() {
    const photo = galleryPhotos[activeImageIndex];
    if (!photo) return;
    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.alt;
    lightboxCategory.textContent = photo.category;
    lightboxCaption.textContent = photo.caption;
  }

  function openLightbox(trigger) {
    const index = Number(trigger.dataset.galleryIndex);
    if (!Number.isInteger(index) || !galleryPhotos[index]) return;
    activeImageIndex = index;
    lastImageTrigger = trigger;
    renderLightboxImage();
    lightbox.showModal();
    document.body.classList.add("experience-lightbox-open");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    closeButton.focus();
  }

  function moveLightbox(direction) {
    activeImageIndex = (activeImageIndex + direction + galleryPhotos.length) % galleryPhotos.length;
    renderLightboxImage();
  }

  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }

  renderGallery();

  galleryGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-index]");
    if (button) openLightbox(button);
  });
  lightbox.querySelector(".experience-lightbox-previous").addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector(".experience-lightbox-next").addEventListener("click", () => moveLightbox(1));
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    document.body.classList.remove("experience-lightbox-open");
    lightbox.classList.remove("is-open");
    lastImageTrigger?.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveLightbox(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveLightbox(-1);
    }
  });

  const backToTop = document.querySelector(".experiences-back-to-top");
  function updateBackToTop() {
    backToTop.classList.toggle("is-visible", window.scrollY > 560);
  }
  updateBackToTop();
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }

  document.querySelectorAll(".nav-dropdown a").forEach((link) => {
    link.addEventListener("click", () => {
      const item = link.closest(".nav-item");
      item.classList.remove("open");
      item.querySelector("button").setAttribute("aria-expanded", "false");
    });
  });
})();
