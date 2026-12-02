(function () {
  const cards = document.querySelectorAll("[data-reveal]");
  if (!cards.length) return;

  const reveal = (card) => card.classList.add("is-visible");

  if (!("IntersectionObserver" in window)) {
    cards.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => observer.observe(card));
})();
