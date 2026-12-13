(function () {
  const list = document.querySelector(".faq");
  if (!list) {
    return;
  }

  list.classList.add("faq--enhanced");

  list.querySelectorAll(".faq__question").forEach(function (button) {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", function () {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.closest(".faq__item").classList.toggle("faq__item--open", open);
    });
  });
})();
