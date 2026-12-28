document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector("[data-menu-toggle], .menu-toggle, #menu-toggle");
  const navMenu = document.querySelector("[data-nav-menu], .nav-menu, nav ul");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const faqButtons = document.querySelectorAll(".faq-question, [data-faq-toggle]");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item") || btn.parentElement;
      if (!item) return;
      const isExpanded = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isExpanded));
    });
  });

  const contactForm = document.querySelector("#contact-form, form[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const statusEl =
        contactForm.querySelector(".form-status") ||
        document.querySelector("#form-status");
      if (statusEl) {
        statusEl.textContent = "تم استلام رسالتك محلياً للمعاينة (نموذج تجريبي).";
      }
      contactForm.reset();
    });
  }
});