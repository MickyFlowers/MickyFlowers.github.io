const buttons = document.querySelectorAll("[data-filter]");
const items = document.querySelectorAll(".list-item");

function showCategory(category) {
  const availableCategories = Array.from(buttons).map((button) => button.dataset.filter);
  const activeCategory = availableCategories.includes(category) ? category : "research";

  buttons.forEach((button) => {
    button.classList.toggle("is-checked", button.dataset.filter === activeCategory);
  });

  items.forEach((item) => {
    item.hidden = !item.classList.contains(activeCategory);
  });

  window.localStorage.setItem("homepage-filter", activeCategory);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showCategory(button.dataset.filter));
});

showCategory(window.localStorage.getItem("homepage-filter") || "research");
