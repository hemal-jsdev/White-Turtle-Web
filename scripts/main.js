(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function show(element) {
    element.classList.remove("reveal-pending");
  }

  function showWithin(target) {
    if (!target) return;
    target.querySelectorAll("[data-reveal]").forEach(show);
  }

  // Only content below the fold is hidden, so nothing already on screen flickers.
  function setUpReveal() {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (!target.classList.contains("reveal-pending")) return;
        show(target);
        target.classList.add("reveal-in");
      });
    });

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-pending");
      observer.observe(element);
    });
  }

  // A jump to a section must land on content that is already visible.
  function setUpAnchorJumps() {
    const showHashTarget = (hash) => showWithin(document.getElementById(hash.slice(1)));

    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (link) showHashTarget(link.hash);
    });
    window.addEventListener("hashchange", () => showHashTarget(window.location.hash));
    showHashTarget(window.location.hash);

    document.addEventListener("focusin", (event) => {
      showWithin(event.target.closest("section"));
    });
  }

  // A jump to the top leaves focus in the footer, so the next Tab would not start from the top.
  function setUpBackToTop() {
    const { body } = document;

    document.querySelector('.footer a[href="#top"]').addEventListener("click", () => {
      body.setAttribute("tabindex", "-1");
      body.focus({ preventScroll: true });
      body.addEventListener("blur", () => body.removeAttribute("tabindex"), { once: true });
    });
  }

  function setUpCurrentSection() {
    const header = document.querySelector(".header");
    const links = [...document.querySelectorAll('.nav__link[href^="#"]')];
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    let isScheduled = false;

    function findCurrentSection() {
      if (window.scrollY <= 0) return undefined;

      const isAtBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (isAtBottom) return sections.at(-1);

      const headerHeight = header.offsetHeight;
      const readingLine = headerHeight + (window.innerHeight - headerHeight) * 0.35;
      return sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
    }

    function update() {
      isScheduled = false;
      const current = findCurrentSection();
      links.forEach((link, index) => {
        if (sections[index] === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function scheduleUpdate() {
      if (isScheduled) return;
      isScheduled = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();
  }

  function setUpCurrentYear() {
    document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
  }

  setUpCurrentYear();
  setUpReveal();
  setUpAnchorJumps();
  setUpBackToTop();
  setUpCurrentSection();
})();
