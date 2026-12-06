const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", () => {
  const isHidden = mainNav.classList.toggle("hidden");
  menuButton.setAttribute("aria-expanded", String(!isHidden));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const selectedFilterClasses = ["bg-slate-100", "text-slate-900"];
const idleFilterClasses = ["text-slate-500"];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.classList.remove(...selectedFilterClasses);
      item.classList.add(...idleFilterClasses);
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add(...selectedFilterClasses);
    button.classList.remove(...idleFilterClasses);
    button.setAttribute("aria-pressed", "true");
    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === "all" || card.dataset.status === selectedFilter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});
