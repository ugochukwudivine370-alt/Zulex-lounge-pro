(function () {
  const upcomingEvents = [
    {
      id: "corrosive-vibez",
      name: "CORROSIVE VIBEZ",
      category: "live",
      categoryLabel: "UPCOMING EVENT",
      image: "images/IMG_E1825.JPG",
      imageAlt: "Official CORROSIVE VIBEZ event poster",
      date: "2026-12-06T20:00:00",
      dateLabel: "Sunday, 6 December 2026",
      redCarpet: "6 PM",
      mainEvent: "8 PM",
      ageRestriction: "18+ ONLY",
      status: "upcoming",
      featured: true
    },
    {
      id: "xmas-eve-party",
      name: "XMAS EVE PARTY",
      category: "special",
      categoryLabel: "UPCOMING EVENT",
      image: "images/IMG_E1826.JPG",
      imageAlt: "Official XMAS EVE PARTY event poster",
      date: "2026-12-24T22:00:00",
      dateLabel: "24 December 2026",
      redCarpet: "7 PM",
      mainEvent: "10 PM",
      status: "upcoming",
      featured: false
    }
  ];

  const pastEvents = [
    {
      title: "An Evening in Good Company",
      date: "Sample archive · 2026",
      description: "A placeholder for photographs from a past ZULEX gathering.",
      video: "images/zulex-look-back.mp4",
      alt: "A look back at a ZULEX gathering"
    },
    {
      title: "Gathered Around the Table",
      date: "Sample archive · 2026",
      description: "Replace this caption with a confirmed event memory.",
      video: "images/zulex-look-back.mp4",
      alt: "A look back at a ZULEX gathering"
    },
    {
      title: "A Night of Live Sound",
      date: "Sample archive · 2026",
      description: "Illustrative past-event content; not a confirmed ZULEX event.",
      video: "images/zulex-look-back.mp4",
      alt: "A look back at a ZULEX live event"
    }
  ];

  const eventGrid = document.getElementById("upcomingEventGrid");
  const pastEventGrid = document.getElementById("pastEventGrid");
  const filterButtons = Array.from(document.querySelectorAll("[data-event-filter]"));
  const resultCount = document.getElementById("eventsResultsCount");

  let activeFilter = "all";
  let filterTransition = 0;

  const eventsHeroVideo = document.querySelector(".events-hero-video");
  if (eventsHeroVideo) {
    const clipStart = 56;
    const clipEnd = 66;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startHeroClip = () => {
      eventsHeroVideo.currentTime = clipStart;
      if (reducedMotion.matches) return;
      const playback = eventsHeroVideo.play();
      if (playback) playback.catch((error) => console.error("The events hero video could not start:", error));
    };

    if (eventsHeroVideo.readyState >= 1) startHeroClip();
    else eventsHeroVideo.addEventListener("loadedmetadata", startHeroClip, { once: true });

    eventsHeroVideo.addEventListener("timeupdate", () => {
      if (!reducedMotion.matches && eventsHeroVideo.currentTime >= clipEnd) {
        eventsHeroVideo.currentTime = clipStart;
      }
    });
  }

  /*
   * Production connection points, intentionally inactive in this demo:
   * event database and user authentication; booking management and live ticket inventory;
   * server-verified payment callbacks; email delivery; and server-side QR validation.
   */
  function loadEvents() {
    return upcomingEvents;
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderFeaturedEvent() {
    const event = upcomingEvents.find((item) => item.featured);
    if (!event) return;
    document.getElementById("featuredEventTitle").textContent = event.name;
    const description = document.getElementById("featuredEventDescription");
    description.textContent = "";
    description.hidden = true;
    const image = document.getElementById("featuredEventImage");
    image.src = event.image;
    image.alt = event.imageAlt;
    const meta = document.getElementById("featuredEventMeta");
    meta.replaceChildren();
    [
      ["Date", event.dateLabel],
      ["Red carpet", event.redCarpet],
      ["Main event", event.mainEvent],
      ...(event.ageRestriction ? [["Age restriction", event.ageRestriction]] : [])
    ].forEach(([label, value]) => {
      const row = makeElement("div", "featured-meta-item");
      row.append(makeElement("span", "", label), makeElement("span", "", value));
      meta.appendChild(row);
    });
  }

  function createEventCard(event) {
    const card = makeElement("article", "upcoming-card official-event reveal is-visible");
    card.id = event.id;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-controls", "eventDetailsDialog");
    card.setAttribute("aria-label", `View details for ${event.name}`);
    card.dataset.eventId = event.id;
    card.dataset.category = event.category;
    card.dataset.status = event.status;

    const imageWrap = makeElement("div", "upcoming-card-image");
    const image = makeElement("img");
    image.src = event.image;
    image.alt = event.imageAlt;
    image.loading = "lazy";
    image.decoding = "async";
    imageWrap.appendChild(image);

    const body = makeElement("div", "upcoming-card-body");
    body.appendChild(makeElement("p", "upcoming-category", event.categoryLabel));
    body.appendChild(makeElement("h3", "", event.name));

    const meta = makeElement("div", "upcoming-meta");
    [
      ["Date", event.dateLabel],
      ["Red carpet", event.redCarpet],
      ["Main event", event.mainEvent]
    ].forEach(([label, value]) => meta.appendChild(makeElement("span", "", `${label}: ${value}`)));
    body.appendChild(meta);
    if (event.ageRestriction) {
      body.appendChild(makeElement("span", "official-event-age", event.ageRestriction));
    }
    card.append(imageWrap, body);
    return card;
  }

  function renderEvents(events) {
    const fragment = document.createDocumentFragment();
    events.forEach((event) => fragment.appendChild(createEventCard(event)));
    eventGrid.replaceChildren(fragment);
    updateEventFilter("all", false);
  }

  function displayEvents() {
    renderEvents(loadEvents());
  }

  function createPastCard(event) {
    const article = makeElement("article", "past-card reveal is-visible");
    const imageWrap = makeElement("div", "past-card-image");
    if (event.video) {
      const video = makeElement("video");
      video.src = event.video;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("aria-label", event.alt);
      imageWrap.appendChild(video);
    } else {
      const image = makeElement("img");
      image.src = event.image;
      image.alt = event.alt;
      image.loading = "lazy";
      imageWrap.appendChild(image);
    }
    const copy = makeElement("div", "past-card-copy");
    copy.append(
      makeElement("p", "", event.date),
      makeElement("h3", "", event.title),
      makeElement("span", "", event.description)
    );
    article.append(imageWrap, copy);
    return article;
  }

  function renderPastEvents() {
    const fragment = document.createDocumentFragment();
    pastEvents.forEach((event) => fragment.appendChild(createPastCard(event)));
    pastEventGrid.replaceChildren(fragment);
  }

  function updateEventFilter(filter, animate) {
    activeFilter = filter;
    filterButtons.forEach((button) => {
      const selected = button.dataset.eventFilter === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    const cards = Array.from(eventGrid.querySelectorAll(".upcoming-card"));
    const matchingCount = cards.filter((card) =>
      filter === "all" ||
      (filter === "upcoming" ? card.dataset.status === "upcoming" : card.dataset.category === filter)
    ).length;
    resultCount.textContent = `${matchingCount} ${matchingCount === 1 ? "event" : "events"}`;
    const transitionId = ++filterTransition;

    cards.forEach((card) => {
      const matches = filter === "all" ||
        (filter === "upcoming" ? card.dataset.status === "upcoming" : card.dataset.category === filter);
      if (matches) {
        card.hidden = false;
        if (animate) {
          card.classList.add("is-filtering-out");
          requestAnimationFrame(() => card.classList.remove("is-filtering-out"));
        }
      } else if (animate) {
        card.classList.add("is-filtering-out");
        window.setTimeout(() => {
          if (transitionId === filterTransition) {
            card.hidden = true;
            card.classList.remove("is-filtering-out");
          }
        }, 220);
      } else {
        card.hidden = true;
      }
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => updateEventFilter(button.dataset.eventFilter, true));
  });

  function getEvent(eventId) {
    return upcomingEvents.find((event) => event.id === eventId);
  }

  const detailsDialog = document.getElementById("eventDetailsDialog");
  const detailsContent = document.getElementById("eventDetailsContent");

  function renderEventDetails(event) {
    detailsContent.replaceChildren();

    const hero = makeElement("div", "details-hero official-event-details-hero");
    const image = makeElement("img");
    image.src = event.image;
    image.alt = event.imageAlt;
    hero.appendChild(image);

    const inner = makeElement("div", "details-inner official-event-details");
    const copy = makeElement("div");
    const title = makeElement("h2", "", event.name);
    title.id = "detailsTitle";
    copy.append(title, makeElement("p", "section-kicker", event.categoryLabel));

    const meta = makeElement("div", "details-meta");
    [
      ["Date", event.dateLabel],
      ["Red carpet", event.redCarpet],
      ["Main event", event.mainEvent],
      ...(event.ageRestriction ? [["Age restriction", event.ageRestriction]] : [])
    ].forEach(([label, value]) => {
      const item = makeElement("span");
      item.append(makeElement("strong", "", `${label}: `), document.createTextNode(value));
      meta.appendChild(item);
    });
    copy.appendChild(meta);
    copy.appendChild(makeElement(
      "p",
      "ticket-enquiry-note",
      "Ask about tickets on WhatsApp. Availability and arrangements must be confirmed by ZULEX."
    ));
    const ticketButton = makeElement("button", "button button-light", "Enquire about tickets");
    ticketButton.type = "button";
    ticketButton.dataset.ticketInquiry = event.id;
    ticketButton.setAttribute("aria-haspopup", "dialog");
    ticketButton.setAttribute("aria-controls", "ticketInquiryDialog");
    copy.appendChild(ticketButton);
    inner.appendChild(copy);
    detailsContent.append(hero, inner);
  }

  function openEventDetails(eventId) {
    const event = getEvent(eventId);
    if (!event) return;
    renderEventDetails(event);
    detailsDialog.showModal();
  }

  const ticketInquiryDialog = document.getElementById("ticketInquiryDialog");
  const ticketInquiryForm = document.getElementById("ticketInquiryForm");
  const ticketInquiryEvent = document.getElementById("ticketInquiryEvent");
  const ticketInquiryEventName = document.getElementById("ticketInquiryEventName");
  const ticketAgeGate = document.getElementById("ticketAgeGate");
  const ticketBirthDate = document.getElementById("ticketBirthDate");
  const ticketAgeStatus = document.getElementById("ticketAgeStatus");
  const ticketInquiryStatus = document.getElementById("ticketInquiryStatus");
  let ageVerifiedEventId = null;

  function ageOnToday(birthDate) {
    const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number);
    const today = new Date();
    let age = today.getFullYear() - birthYear;
    if (today.getMonth() + 1 < birthMonth || (today.getMonth() + 1 === birthMonth && today.getDate() < birthDay)) {
      age -= 1;
    }
    return age;
  }

  function openTicketInquiry(eventId) {
    const event = getEvent(eventId);
    if (!event) return;
    ticketInquiryForm.reset();
    ticketInquiryEvent.value = event.id;
    ticketInquiryEventName.textContent = event.name;
    ticketAgeGate.hidden = !event.ageRestriction;
    ticketInquiryForm.hidden = Boolean(event.ageRestriction);
    ticketBirthDate.value = "";
    ticketBirthDate.required = Boolean(event.ageRestriction);
    ticketBirthDate.setCustomValidity("");
    ticketAgeStatus.replaceChildren();
    ticketAgeStatus.classList.remove("is-visible", "is-error", "is-success");
    ticketInquiryStatus.replaceChildren();
    ticketInquiryStatus.classList.remove("is-visible", "is-error", "is-success");
    ageVerifiedEventId = event.ageRestriction ? null : event.id;

    if (event.ageRestriction) {
      const latestAllowedBirthDate = new Date();
      latestAllowedBirthDate.setFullYear(latestAllowedBirthDate.getFullYear() - 18);
      const year = latestAllowedBirthDate.getFullYear();
      const month = String(latestAllowedBirthDate.getMonth() + 1).padStart(2, "0");
      const day = String(latestAllowedBirthDate.getDate()).padStart(2, "0");
      ticketBirthDate.max = `${year}-${month}-${day}`;
    }

    if (detailsDialog.open) detailsDialog.close();
    ticketInquiryDialog.showModal();
  }

  eventGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".upcoming-card");
    if (card) openEventDetails(card.dataset.eventId);
  });
  eventGrid.addEventListener("keydown", (event) => {
    const card = event.target.closest(".upcoming-card");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openEventDetails(card.dataset.eventId);
    }
  });

  detailsDialog.addEventListener("click", (event) => {
    if (event.target === detailsDialog) detailsDialog.close();
  });

  document.addEventListener("click", (event) => {
    const inquiryButton = event.target.closest("[data-ticket-inquiry]");
    if (inquiryButton) openTicketInquiry(inquiryButton.dataset.ticketInquiry);
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  ticketInquiryDialog.addEventListener("click", (event) => {
    if (event.target === ticketInquiryDialog) ticketInquiryDialog.close();
  });
  document.getElementById("verifyTicketAge").addEventListener("click", () => {
    const selectedEvent = getEvent(ticketInquiryEvent.value);
    if (!selectedEvent?.ageRestriction) return;
    if (!ticketBirthDate.value) {
      window.ZulexWhatsApp.setStatus(ticketAgeStatus, "Enter your date of birth to continue.", true);
      ticketBirthDate.focus();
      return;
    }
    if (ageOnToday(ticketBirthDate.value) < 18) {
      window.ZulexWhatsApp.setStatus(
        ticketAgeStatus,
        "CORROSIVE VIBEZ is 18+ only. Ticket enquiries are limited to adults.",
        true
      );
      ticketBirthDate.focus();
      return;
    }

    ageVerifiedEventId = selectedEvent.id;
    ticketAgeGate.hidden = true;
    ticketInquiryForm.hidden = false;
    ticketInquiryForm.querySelector('[name="name"]').focus();
  });

  ticketInquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedEvent = getEvent(ticketInquiryEvent.value);
    if (!selectedEvent) {
      window.ZulexWhatsApp.setStatus(ticketInquiryStatus, "Choose an event before continuing.", true);
      return;
    }
    if (selectedEvent.ageRestriction && ageVerifiedEventId !== selectedEvent.id) {
      ticketInquiryForm.hidden = true;
      ticketAgeGate.hidden = false;
      window.ZulexWhatsApp.setStatus(ticketAgeStatus, "Verify your age to continue.", true);
      ticketBirthDate.focus();
      return;
    }
    if (!window.ZulexWhatsApp.validateForm(ticketInquiryForm, ticketInquiryStatus)) return;

    const formData = new FormData(ticketInquiryForm);
    const value = (name) => String(formData.get(name) || "").trim();
    const message = [
      "Hello ZULEX Club & Lounge,",
      "",
      "I am interested in booking tickets for an upcoming event.",
      "",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Event: ${selectedEvent.name}`,
      `Ticket Type: ${value("ticketType") || "Please advise"}`,
      `Number of Tickets: ${value("quantity")}`,
      "",
      "Please confirm availability and payment details.",
      "",
      "Thank you."
    ].join("\n");
    window.ZulexWhatsApp.openChat(message, ticketInquiryStatus, "ticket enquiry");
  });

  const countdownEvent = upcomingEvents.find((event) => event.featured);
  const countdown = document.getElementById("eventCountdown");
  document.getElementById("countdownEventName").textContent = countdownEvent.name;
  let countdownTimer;
  function updateCountdown() {
    const remaining = new Date(countdownEvent.date).getTime() - Date.now();
    if (remaining <= 0) {
      countdown.replaceChildren(makeElement("p", "countdown-started", "This event has started."));
      if (countdownTimer) window.clearInterval(countdownTimer);
      return;
    }
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining / 3600000) % 24),
      minutes: Math.floor((remaining / 60000) % 60),
      seconds: Math.floor((remaining / 1000) % 60)
    };
    Object.entries(values).forEach(([unit, value]) => {
      const element = countdown.querySelector(`[data-countdown="${unit}"]`);
      if (element) element.textContent = String(value).padStart(2, "0");
    });
  }
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);

  const privateEventDate = document.querySelector('#privateEnquiryForm input[name="date"]');
  if (privateEventDate) {
    const today = new Date();
    privateEventDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  }

  document.getElementById("privateEnquiryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = document.getElementById("privateEnquiryFeedback");
    if (!window.ZulexWhatsApp.validateForm(form, feedback)) return;

    const formData = new FormData(form);
    const value = (name) => String(formData.get(name) || "").trim();
    const message = [
      "Hello ZULEX Club & Lounge,",
      "",
      "I would like to make an event booking.",
      "",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Email: ${value("email")}`,
      `Event: ${value("eventType")}`,
      `Event Date: ${value("date")}`,
      `Number of Guests: ${value("guests")}`,
      `Additional Information: ${value("details") || "None"}`,
      "",
      "Please provide the next steps. Thank you."
    ].join("\n");
    window.ZulexWhatsApp.openChat(message, feedback, "private event booking request");
  });

  document.querySelectorAll("#eventFaqList details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
      if (detail.open) {
        document.querySelectorAll("#eventFaqList details").forEach((other) => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });

  const backToTop = document.querySelector(".events-back-to-top");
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

  function updateBackToTop() {
    backToTop.classList.toggle("is-visible", window.scrollY > 560);
  }
  updateBackToTop();
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  renderFeaturedEvent();
  displayEvents();
  renderPastEvents();

  function openRequestedEventFromHash() {
    const requestedEventId = decodeURIComponent(window.location.hash.slice(1));
    if (!getEvent(requestedEventId)) return;
    document.getElementById(requestedEventId).scrollIntoView();
    if (!detailsDialog.open) openEventDetails(requestedEventId);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    const eventId = link?.hash.slice(1);
    if (!eventId || !getEvent(decodeURIComponent(eventId))) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    openRequestedEventFromHash();
  });
  window.addEventListener("hashchange", openRequestedEventFromHash);
  openRequestedEventFromHash();
})();
