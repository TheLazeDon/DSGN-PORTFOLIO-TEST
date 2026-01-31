// Utility: set footer year on all pages
(function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

// Projects: toggle details (View Details / Hide Details)
(function projectToggles() {
  const buttons = document.querySelectorAll(".toggle-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isHidden = panel.classList.contains("hidden");
      panel.classList.toggle("hidden");

      btn.textContent = isHidden ? "Hide Details" : "View Details";
    });
  });
})();

// Contact: simple form validation (no reload)
(function contactValidation() {
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  if (!form || !msg) return;

  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const messageEl = document.getElementById("message");

  function isValidEmail(email) {
    // simple email check (enough for assignment)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function showMessage(text, ok) {
    msg.textContent = text;
    msg.style.borderColor = ok ? "rgba(255,255,255,.18)" : "rgba(255,59,59,.35)";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (nameEl?.value || "").trim();
    const email = (emailEl?.value || "").trim();
    const message = (messageEl?.value || "").trim();

    if (!name) return showMessage("Please enter your full name.", false);
    if (!email) return showMessage("Please enter your email address.", false);
    if (!isValidEmail(email)) return showMessage("Please enter a valid email (example: you@email.com).", false);
    if (!message) return showMessage("Please type your message.", false);
    if (message.length < 10) return showMessage("Message is too short. Please add more details.", false);

    showMessage("Message submitted successfully. We will get back to you soon.", true);
    form.reset();
  });
})();
