(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('svg use[href="#badge-google"]').forEach((use) => {
    const badge = document.createElement("img");
    badge.src = "assets/icons/Badge_GetItOnGP_ptpt_Digital_Fullcolor_GooglePlay.png";
    badge.alt = "Disponível no Google Play";
    badge.style.height = "40px";
    badge.style.width = "auto";
    use.closest("svg").replaceWith(badge);
  });

  const panels = document.querySelectorAll(".app-panel");
  if (!panels.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    panels.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );

  panels.forEach((el) => io.observe(el));
})();
