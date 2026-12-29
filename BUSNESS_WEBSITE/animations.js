(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    return;
  }

  const revealTargets = document.querySelectorAll(
    "section:not(#home) > h2, " +
      "section:not(#home) > .portfolio-intro, " +
      ".about-container, .contact-container, " +
      ".service-card, .process-card, .project-card, " +
      ".business-visual-gallery img, .menu-card, .product"
  );

  if (revealTargets.length === 0) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -32px 0px",
    }
  );

  revealTargets.forEach((target, index) => {
    target.classList.add("reveal");
    target.style.setProperty("--reveal-delay", `${(index % 4) * 45}ms`);
    observer.observe(target);
  });

  document.documentElement.classList.add("motion-enabled");
})();
