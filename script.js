// Smooth scroll to sections on same page
const navScrollButtons = document.querySelectorAll("[data-target]");

navScrollButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const targetSelector = btn.getAttribute("data-target");
    if (!targetSelector) return;
    const section = document.querySelector(targetSelector);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Simple contact form handler
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thanks! Your message for LIRIDEX has been recorded locally.");
    contactForm.reset();
  });
}
