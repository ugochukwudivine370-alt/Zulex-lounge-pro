(function () {
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("contactFormStatus");

  if (form && formStatus) {
    const fields = [
      { input: document.getElementById("contactName"), error: document.getElementById("contactNameError"), message: "Please enter your name." },
      { input: document.getElementById("contactEmail"), error: document.getElementById("contactEmailError"), message: "Please enter a valid email address." },
      { input: document.getElementById("contactPhone"), error: document.getElementById("contactPhoneError"), message: "Please enter a valid phone number or leave it blank." },
      { input: document.getElementById("contactSubject"), error: document.getElementById("contactSubjectError"), message: "Please add a subject." },
      { input: document.getElementById("contactMessage"), error: document.getElementById("contactMessageError"), message: "Please enter a message." }
    ];

    function validateField(field) {
      const value = field.input.value.trim();
      let message = "";
      if (!value && field.input.required) {
        message = field.message;
      } else if (field.input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = field.message;
      } else if (field.input.type === "tel" && value && !window.ZulexWhatsApp.isValidPhone(value)) {
        message = field.message;
      }

      field.input.setAttribute("aria-invalid", String(Boolean(message)));
      field.error.textContent = message;
      field.error.classList.toggle("is-visible", Boolean(message));
      return !message;
    }

    fields.forEach((field) => {
      field.input.setAttribute("aria-invalid", "false");
      field.input.addEventListener("input", () => {
        if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
        formStatus.textContent = "";
        formStatus.className = "contact-form-status";
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";
      formStatus.className = "contact-form-status";

      const invalidFields = fields.filter((field) => !validateField(field));
      if (invalidFields.length) {
        formStatus.textContent = "Please check the highlighted fields and try again.";
        formStatus.classList.add("is-visible", "is-error");
        invalidFields[0].input.focus();
        return;
      }

      const formData = new FormData(form);
      const value = (name) => String(formData.get(name) || "").trim();
      const message = [
        "Hello ZULEX Club & Lounge,",
        "",
        "I have a general enquiry.",
        "",
        `Name: ${value("name")}`,
        `Phone: ${value("phone") || "Not provided"}`,
        `Email: ${value("email")}`,
        `Subject: ${value("subject")}`,
        `Message: ${value("message")}`,
        "",
        "Please get back to me when convenient.",
        "",
        "Thank you."
      ].join("\n");
      window.ZulexWhatsApp.openChat(message, formStatus, "message");
    });
  }

  const backToTop = document.querySelector(".contact-back-to-top");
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
