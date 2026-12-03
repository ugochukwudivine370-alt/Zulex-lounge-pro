(function () {
  const foodItems = [];
  const signatureDrinks = [];
  const freshBeverages = [];
  const hotBeverages = [];

  function makePrice() {
    const price = document.createElement("span");
    price.className = "dish-price";
    price.textContent = "";
    return price;
  }

  function renderFood() {
    const container = document.getElementById("foodItems");
    if (!container) return;
    const fragment = document.createDocumentFragment();

    foodItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "food-dish";
      card.dataset.category = item.category;

      const imageWrap = document.createElement("div");
      imageWrap.className = "food-dish-image";
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;
      image.loading = "lazy";
      imageWrap.appendChild(image);

      const copy = document.createElement("div");
      copy.className = "food-dish-copy";
      const head = document.createElement("div");
      head.className = "food-dish-head";
      const name = document.createElement("h3");
      name.textContent = item.name;
      head.appendChild(name);
      if (item.featured) {
        const label = document.createElement("span");
        label.className = "dish-featured";
        label.textContent = "ZULEX favourite";
        head.appendChild(label);
      }
      const description = document.createElement("p");
      description.textContent = item.description;
      copy.append(head, description, makePrice());
      card.append(imageWrap, copy);
      fragment.appendChild(card);
    });

    container.replaceChildren(fragment);
  }

  function renderSignatureDrinks() {
    const container = document.getElementById("drinksItems");
    if (!container) return;
    const fragment = document.createDocumentFragment();

    signatureDrinks.forEach((drink) => {
      const card = document.createElement("article");
      card.className = "drink-card";
      const imageWrap = document.createElement("div");
      imageWrap.className = "drink-card-image";
      const image = document.createElement("img");
      image.src = drink.image;
      image.alt = drink.name;
      image.loading = "lazy";
      imageWrap.appendChild(image);
      const copy = document.createElement("div");
      copy.className = "drink-card-copy";
      const note = document.createElement("span");
      note.textContent = "Zero-proof signature";
      const name = document.createElement("h3");
      name.textContent = drink.name;
      const description = document.createElement("p");
      description.textContent = drink.description;
      copy.append(note, name, description, makePrice());
      card.append(imageWrap, copy);
      fragment.appendChild(card);
    });
    container.replaceChildren(fragment);
  }

  function renderBeverageGroups(data, containerId, withImages) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const fragment = document.createDocumentFragment();

    data.forEach((group) => {
      const section = document.createElement("section");
      section.className = withImages ? "beverage-group" : "hot-beverage-group";
      section.id = group.id;
      const heading = document.createElement("h3");
      heading.textContent = group.title;
      section.appendChild(heading);

      if (withImages) {
        const intro = document.createElement("p");
        intro.textContent = group.description;
        const image = document.createElement("img");
        image.className = "beverage-group-image";
        image.src = group.image;
        image.alt = group.title;
        image.loading = "lazy";
        section.append(intro, image);
      }

      const list = document.createElement("div");
      list.className = "beverage-items";
      group.items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "beverage-item";
        const name = document.createElement("strong");
        name.textContent = item;
        row.append(name, makePrice());
        list.appendChild(row);
      });
      section.appendChild(list);
      fragment.appendChild(section);
    });

    container.replaceChildren(fragment);
  }

  renderFood();
  renderSignatureDrinks();
  renderBeverageGroups(freshBeverages, "beverageGroups", true);
  renderBeverageGroups(hotBeverages, "hotBeverageGroups", false);

  const filters = Array.from(document.querySelectorAll(".food-filters [data-filter]"));
  const dishes = Array.from(document.querySelectorAll(".food-dish"));
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      dishes.forEach((dish) => {
        dish.hidden = selected !== "all" && dish.dataset.category !== selected;
      });
    });
  });

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 560);
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const dialog = document.getElementById("reservationDialog");
  const openDialog = document.querySelector("[data-open-reservation]");
  const closeDialog = document.querySelector(".dialog-close");
  const reservationForm = document.getElementById("reservationForm");
  const reservationStatus = document.getElementById("reservationStatus");

  const reservationDate = reservationForm?.elements.namedItem("date");
  if (reservationDate) {
    const today = new Date();
    reservationDate.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  }

  if (dialog && openDialog && typeof dialog.showModal === "function") {
    const showReservationDialog = () => dialog.showModal();
    openDialog.addEventListener("click", showReservationDialog);
    closeDialog?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    if (window.location.hash === "#reservation") showReservationDialog();
    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#reservation" && !dialog.open) showReservationDialog();
    });
    reservationForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.ZulexWhatsApp.validateForm(reservationForm, reservationStatus)) return;

      const formData = new FormData(reservationForm);
      const value = (name) => String(formData.get(name) || "").trim();
      const message = [
        "Hello ZULEX Club & Lounge,",
        "",
        "I would like to reserve a table.",
        "",
        `Name: ${value("name")}`,
        `Phone: ${value("phone")}`,
        `Email: ${value("email")}`,
        `Reservation Date: ${value("date")}`,
        `Preferred Time: ${value("time")}`,
        `Number of Guests: ${value("guests")}`,
        `Additional Requests: ${value("requests") || "None"}`,
        "",
        "Please confirm availability.",
        "",
        "Thank you."
      ].join("\n");
      window.ZulexWhatsApp.openChat(message, reservationStatus, "table reservation");
    });
  } else if (openDialog) {
    openDialog.addEventListener("click", () => reservationForm?.scrollIntoView({ behavior: "smooth" }));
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

  document.querySelectorAll(".menu-nav-item .nav-dropdown a").forEach((link) => {
    link.addEventListener("click", () => {
      const item = link.closest(".nav-item");
      item?.classList.remove("open");
      item?.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
  });
})();
