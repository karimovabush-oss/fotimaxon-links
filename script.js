(() => {
  "use strict";
  const config = window.FOTIMAXON_CONTACTS || {};
  const normalisePhone = value => String(value || "").replace(/[^\d+]/g, "");
  function setLink(key, url) {
    const el = document.querySelector(`[data-link="${key}"]`);
    if (!el) return;
    if (url) {
      el.href = url;
      el.classList.remove("is-disabled");
      el.removeAttribute("aria-disabled");
      if (/^https?:/i.test(url)) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
    } else {
      el.href = "#";
      el.classList.add("is-disabled");
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", event => event.preventDefault());
    }
  }
  setLink("instagram", config.instagram || "");
  setLink("telegram", config.telegram || "https://t.me/fotimaxondiamond");
  setLink("admin", config.adminTelegram || "https://t.me/fotimaxon_gold");
  setLink("website", config.website || "https://fotimaxondiamond.uz/");
  [0, 1].forEach(index => {
    const key = `phone${index + 1}`;
    const phone = normalisePhone((config.phones || [])[index]);
    setLink(key, phone ? `tel:${phone}` : "");
    const label = document.querySelector(`[data-phone-label="${key}"]`);
    if (label) label.textContent = phone || "Номер добавим после подтверждения";
  });
})();