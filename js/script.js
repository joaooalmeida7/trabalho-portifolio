document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector("[data-menu-button]");
  const navLinks = document.querySelector("[data-nav-links]");
  const themeButton = document.querySelector("[data-theme-toggle]");
  const yearElements = document.querySelectorAll("[data-current-year]");
  const contactForm = document.querySelector("[data-contact-form]");
  const formFeedback = document.querySelector("[data-form-feedback]");
  const savedTheme = localStorage.getItem("portfolio-theme");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    updateThemeButton(true);
  }

  function updateThemeButton(isLight) {
    if (!themeButton) return;
    themeButton.textContent = isLight ? "☀" : "☾";
    themeButton.setAttribute(
      "aria-label",
      isLight ? "Ativar tema escuro" : "Ativar tema claro"
    );
  }

  function toggleTheme() {
    const isLight = document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    updateThemeButton(isLight);
  }

  function toggleMenu() {
    if (!menuButton || !navLinks) return;
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  }

  themeButton?.addEventListener("click", toggleTheme);
  menuButton?.addEventListener("click", toggleMenu);

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      if (menuButton) menuButton.textContent = "☰";
    });
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("nome") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("mensagem") || "").trim();

    if (name.length < 2 || !email.includes("@") || message.length < 10) {
      formFeedback.textContent =
        "Preencha nome, e-mail válido e uma mensagem com pelo menos 10 caracteres.";
      return;
    }

    formFeedback.textContent =
      `Obrigado, ${name}! A validação foi concluída. Este formulário é demonstrativo.`;
    contactForm.reset();
  });

  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
});
