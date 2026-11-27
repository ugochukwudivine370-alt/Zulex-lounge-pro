(function () {
  const phoneNumber = "2348168987289";

  document.addEventListener("input", (event) => {
    if (event.target.matches("input, select, textarea")) event.target.setCustomValidity("");
  });
  document.addEventListener("change", (event) => {
    if (event.target.matches("input, select, textarea")) event.target.setCustomValidity("");
  });

  function isValidPhone(value) {
    const phone = value.trim();
    const digits = phone.replace(/\D/g, "");
    return /^\+?[\d\s().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15;
  }

  function setStatus(status, message, isError) {
    status.replaceChildren(document.createTextNode(message));
    status.classList.add("is-visible");
    status.classList.toggle("is-error", isError);
    status.classList.toggle("is-success", !isError);
  }

  function validateForm(form, status) {
    const fields = Array.from(form.querySelectorAll("input, select, textarea"));
    fields.forEach((field) => field.setCustomValidity(""));

    for (const field of fields) {
      if (field.required && !field.value.trim()) {
        field.setCustomValidity("Please complete this required field.");
      } else if (field.type === "tel" && field.value.trim() && !isValidPhone(field.value)) {
        field.setCustomValidity("Enter a valid phone number with 7 to 15 digits.");
      }

      if (!field.validity.valid) {
        field.reportValidity();
        field.focus();
        setStatus(status, "Please check the highlighted fields and try again.", true);
        return false;
      }
    }

    if (!form.reportValidity()) {
      setStatus(status, "Please check the highlighted fields and try again.", true);
      return false;
    }
    return true;
  }

  function buildUrl(message) {
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  }

  function openChat(message, status, requestType) {
    const url = buildUrl(message);
    status.replaceChildren();
    status.append(
      document.createTextNode(
        `Opening WhatsApp to complete your ${requestType}. Press Send to deliver your message; booking requests remain pending until ZULEX confirms them. `
      )
    );

    const fallbackLink = document.createElement("a");
    fallbackLink.className = "whatsapp-fallback-link";
    fallbackLink.href = url;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "Open WhatsApp";
    status.append(fallbackLink, document.createTextNode(" or "));

    const phoneLink = document.createElement("a");
    phoneLink.className = "whatsapp-fallback-link";
    phoneLink.href = "tel:+2349048500783";
    phoneLink.textContent = "call 09048500783";
    status.append(phoneLink, document.createTextNode(" if WhatsApp is unavailable."));
    status.classList.add("is-visible");
    status.classList.remove("is-error", "is-success");

    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      status.firstChild.textContent = "Your browser could not open WhatsApp automatically. Use ";
    }
  }

  window.ZulexWhatsApp = Object.freeze({
    buildUrl,
    isValidPhone,
    openChat,
    setStatus,
    validateForm
  });
})();
