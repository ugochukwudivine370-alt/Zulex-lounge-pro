(function () {
  const photoData = [
    { group: "restaurant", category: "restaurant", categoryLabel: "Restaurant", caption: "The ZULEX exterior", alt: "Daytime exterior of ZULEX Lounge & Club", shape: "gallery-wide", image: "images/QTWM3655.WEBP" },
    { group: "restaurant", category: "restaurant", categoryLabel: "Restaurant", caption: "The interior at ZULEX", alt: "Interior seating area at ZULEX Lounge & Club", shape: "gallery-tall", image: "images/LUWT5449.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "Fresh from the grill", alt: "Grilled meat, fish and seafood prepared at ZULEX", shape: "gallery-wide", image: "images/JXUD8839.WEBP" },
    { group: "lounge", category: "lounge", categoryLabel: "Lounge", caption: "A toast to the evening", alt: "Fruit-garnished cocktails served at ZULEX", shape: "gallery-square", image: "images/XEMA0355.WEBP" },
    { group: "moments", category: "entertainment", categoryLabel: "Entertainment", caption: "When the room comes alive", alt: "Guests enjoying the lounge and entertainment area at ZULEX", shape: "gallery-wide", image: "images/JGSK2324.WEBP" },
    { group: "moments", category: "events", categoryLabel: "Events", caption: "An evening at ZULEX", alt: "ZULEX exterior and outdoor dining area illuminated at night", shape: "gallery-wide", image: "images/SEVE4844.WEBP" },
    { group: "restaurant", category: "restaurant", categoryLabel: "Restaurant", caption: "Dining across two levels", alt: "Two-level hospitality interior with balcony seating and dining tables", shape: "gallery-wide", image: "images/ARJW1474.WEBP" },
    { group: "restaurant", category: "restaurant", categoryLabel: "Restaurant", caption: "The lounge and upper level", alt: "ZULEX interior with lounge tables and upper-level seating", shape: "gallery-tall", image: "images/GZIQ4513.WEBP" },
    { group: "restaurant", category: "restaurant", categoryLabel: "Restaurant", caption: "An open dining space", alt: "Interior dining and lounge seating at ZULEX", shape: "gallery-square", image: "images/AQZC5374.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "A generous sharing platter", alt: "Shared platter of grilled food, sides and drinks", shape: "gallery-tall", image: "images/ITPZ3988.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "Fresh from the kitchen", alt: "Grilled dishes arranged on a serving board", shape: "gallery-wide", image: "images/KDJC8737.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "A platter for the table", alt: "Tiered serving stand with assorted grilled food", shape: "gallery-square", image: "images/NOOJ6024.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "Made for sharing", alt: "A selection of grilled food and sides served together", shape: "", image: "images/HRIC0052.WEBP" },
    { group: "moments", category: "events", categoryLabel: "Events", caption: "Xmas Eve Party · Event Poster", alt: "ZULEX Club & Lounge Christmas Eve Party poster", shape: "gallery-poster", image: "images/JSOY9989.WEBP" },
    { group: "moments", category: "events", categoryLabel: "Events", caption: "Corrosive Vibez · Event Poster", alt: "ZULEX Club & Lounge Corrosive Vibez event poster", shape: "gallery-poster", image: "images/GWMM4226.WEBP" },
    { group: "lounge", category: "lounge", categoryLabel: "Lounge", caption: "ZULEX Cocktails", alt: "ZULEX Cocktails display and illustrated drinks menu", shape: "gallery-tall", image: "images/BEFA9852.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "ZULEX Kitchen · Menu Poster", alt: "ZULEX Kitchen food promotion featuring plated dishes", shape: "gallery-poster gallery-tall", image: "images/NSGI3247.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "Pool tables under warm lights", alt: "Pool tables and seating in the ZULEX leisure area", shape: "gallery-wide", image: "images/FSPV8322.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "A game at ZULEX", alt: "Pool table inside the ZULEX games area", shape: "gallery-tall", image: "images/HKCO7223.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "The tables are ready", alt: "Close view of a pool table in the lounge", shape: "gallery-square", image: "images/TBIA8026.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "An evening at the games tables", alt: "Pool tables and seating in the ZULEX games area", shape: "", image: "images/AXQY0606.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "Play a frame", alt: "Pool table and seating inside the ZULEX leisure area", shape: "gallery-wide", image: "images/IESU5375.WEBP" },
    { group: "lounge", category: "lounge", categoryLabel: "Lounge", caption: "A quieter corner outdoors", alt: "Outdoor lounge seating beneath leafy greenery", shape: "gallery-square", image: "images/RITP2916.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "The billiards room", alt: "Pool tables in the ZULEX billiards room", shape: "gallery-tall", image: "images/FONU0076.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "Pool and conversation", alt: "Billiards table surrounded by lounge seating", shape: "", image: "images/AGFP4752.WEBP" },
    { group: "lounge", category: "lounge", categoryLabel: "Lounge", caption: "Relax beneath the greenery", alt: "Outdoor seating area with leafy canopy and lounge chairs", shape: "gallery-wide", image: "images/TXPE5175.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "A closer look at the table", alt: "Pool table in the ZULEX games area", shape: "gallery-square", image: "images/EBPW0535.WEBP" },
    { group: "food", category: "food", categoryLabel: "Food & Dining", caption: "ZULEX Kitchen · Menu Poster", alt: "ZULEX Kitchen food promotion featuring continental dishes", shape: "gallery-poster gallery-tall", image: "images/NAVR7155.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "Games with friends", alt: "Billiards table and seating in the ZULEX leisure area", shape: "gallery-tall", image: "images/AFRN6339.WEBP" },
    { group: "games", category: "games", categoryLabel: "Games & Leisure", caption: "Inside the billiards room", alt: "Interior view of the ZULEX pool and games area", shape: "gallery-wide", image: "images/FRVT7244.WEBP" },
    { group: "moments", category: "private", categoryLabel: "Private Celebrations", caption: "A room for gathering", alt: "Large event room arranged with dining tables and warm lighting", shape: "gallery-square", image: "images/NONR7300.WEBP" },
    { group: "moments", category: "private", categoryLabel: "Private Celebrations", caption: "Space for a celebration", alt: "Event dining room arranged with tables for a gathering", shape: "gallery-wide", image: "images/MSOV0190.WEBP" }
  ];

  const groupData = [
    { id: "restaurant", kicker: "SPACE TO GATHER", title: "The Restaurant", description: "Warm interiors, beautiful details and the pleasure of a table shared." },
    { id: "food", kicker: "FRESH FROM THE KITCHEN", title: "A Taste of ZULEX", description: "A closer look at the colours, textures and care behind every plate." },
    { id: "lounge", kicker: "SETTLE INTO THE EVENING", title: "The ZULEX Lounge", description: "Soft lighting, intimate corners and a welcoming place to stay awhile." },
    { id: "moments", kicker: "GATHER, CELEBRATE, FEEL THE MOMENT", title: "Moments That Matter", description: "Live entertainment, special gatherings and occasions made personal." },
    { id: "games", kicker: "TAKE A BREAK AND PLAY", title: "Games & Leisure", description: "Pool tables, relaxed seating and room to enjoy time together." }
  ];

  const initialVisible = 12;
  const loadBatchSize = 6;
  const groupsContainer = document.getElementById("galleryGroups");
  const filterButtons = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const loadMoreButton = document.getElementById("loadMorePhotos");
  const galleryCount = document.getElementById("galleryCount");
  let visibleCount = initialVisible;
  let activeFilter = "all";
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastTrigger = null;

  function createPhotoCard(photo, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `gallery-item ${photo.shape || ""}`.trim();
    button.dataset.category = photo.category;
    button.dataset.photoIndex = String(index);
    button.setAttribute("aria-label", `View ${photo.categoryLabel.toLowerCase()} photograph: ${photo.caption}`);

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.alt;
    image.loading = "lazy";

    const copy = document.createElement("span");
    copy.className = "gallery-item-copy";
    const title = document.createElement("span");
    const category = document.createElement("small");
    category.textContent = photo.categoryLabel;
    const caption = document.createElement("strong");
    caption.textContent = photo.caption;
    title.append(category, caption);
    const view = document.createElement("span");
    view.className = "gallery-item-view";
    view.setAttribute("aria-hidden", "true");
    view.textContent = "↗";
    copy.append(title, view);
    button.append(image, copy);
    if (index >= initialVisible) button.hidden = true;
    button.classList.add("reveal");
    return button;
  }

  function renderGallery() {
    if (!groupsContainer) return;
    const fragment = document.createDocumentFragment();
    groupData.forEach((group) => {
      const section = document.createElement("section");
      section.className = "gallery-group";
      section.dataset.group = group.id;

      const heading = document.createElement("header");
      heading.className = "gallery-group-heading reveal";
      const headingCopy = document.createElement("div");
      const kicker = document.createElement("p");
      kicker.className = "section-kicker";
      kicker.textContent = group.kicker;
      const title = document.createElement("h3");
      title.textContent = group.title;
      headingCopy.append(kicker, title);
      const description = document.createElement("p");
      description.textContent = group.description;
      heading.append(headingCopy, description);

      const grid = document.createElement("div");
      grid.className = "gallery-grid";
      photoData.forEach((photo, index) => {
        if (photo.group === group.id) grid.appendChild(createPhotoCard(photo, index));
      });
      section.append(heading, grid);
      fragment.appendChild(section);
    });
    groupsContainer.replaceChildren(fragment);
  }

  function getVisibleCards() {
    return Array.from(document.querySelectorAll(".gallery-item")).filter((item) => !item.hidden);
  }

  function updateGalleryCount() {
    const visibleCountNow = getVisibleCards().length;
    galleryCount.textContent = `${visibleCountNow} of ${photoData.length} photographs`;
  }

  function updateGroupVisibility() {
    document.querySelectorAll(".gallery-group").forEach((group) => {
      const hasVisibleItems = group.querySelector(".gallery-item:not([hidden])");
      group.hidden = !hasVisibleItems;
    });
  }

  function applyFilter(category) {
    activeFilter = category;
    filterButtons.forEach((button) => {
      const selected = button.dataset.galleryFilter === category;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    const revealAll = category === "all";
    if (revealAll) visibleCount = photoData.length;
    document.querySelectorAll(".gallery-item").forEach((item) => {
      const matches = revealAll || item.dataset.category === category;
      item.hidden = !matches;
      if (matches && !item.classList.contains("is-visible")) item.classList.add("is-new");
    });

    if (category !== "all") {
      loadMoreButton.hidden = true;
    } else {
      loadMoreButton.hidden = visibleCount >= photoData.length;
    }

    updateGroupVisibility();
    updateGalleryCount();
  }

  function loadMore() {
    if (activeFilter !== "all") return;
    const nextCount = Math.min(visibleCount + loadBatchSize, photoData.length);
    for (let index = visibleCount; index < nextCount; index += 1) {
      const item = document.querySelector(`.gallery-item[data-photo-index="${index}"]`);
      if (item) {
        item.hidden = false;
        item.classList.add("is-new");
      }
    }
    visibleCount = nextCount;
    loadMoreButton.hidden = visibleCount >= photoData.length;
    updateGroupVisibility();
    updateGalleryCount();
  }

  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCategory = lightbox.querySelector(".lightbox-category");
  const lightboxTitle = lightbox.querySelector(".lightbox-title");
  const closeButton = lightbox.querySelector(".lightbox-close");

  function renderLightboxImage() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    const photo = photoData[Number(item.dataset.photoIndex)];
    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.alt;
    lightboxCategory.textContent = photo.categoryLabel;
    lightboxTitle.textContent = photo.caption;
  }

  function openLightbox(item) {
    lightboxItems = getVisibleCards();
    lightboxIndex = lightboxItems.indexOf(item);
    if (lightboxIndex < 0) return;
    lastTrigger = item;
    renderLightboxImage();
    lightbox.showModal();
    document.body.classList.add("gallery-lightbox-open");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    closeButton.focus();
  }

  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }

  function moveLightbox(direction) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + direction + lightboxItems.length) % lightboxItems.length;
    renderLightboxImage();
  }

  renderGallery();
  updateGalleryCount();
  updateGroupVisibility();

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      closeLightbox();
      applyFilter(button.dataset.galleryFilter);
    });
  });

  loadMoreButton?.addEventListener("click", loadMore);
  groupsContainer?.addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");
    if (item && !item.hidden) openLightbox(item);
  });

  lightbox.querySelector(".lightbox-previous").addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightboxImage || event.target.closest(".lightbox-arrow, .lightbox-close")) return;
    closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    document.body.classList.remove("gallery-lightbox-open");
    lightbox.classList.remove("is-open");
    lastTrigger?.focus();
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

  const backToTop = document.querySelector(".gallery-back-to-top");
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 560);
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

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
      item?.classList.remove("open");
      item?.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
  });
})();
