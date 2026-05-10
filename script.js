const buttons = document.querySelectorAll("[data-filter]");
const items = document.querySelectorAll(".list-item");

function showCategory(category) {
  buttons.forEach((button) => {
    button.classList.toggle("is-checked", button.dataset.filter === category);
  });

  items.forEach((item) => {
    item.hidden = !item.classList.contains(category);
  });

  window.localStorage.setItem("homepage-filter", category);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showCategory(button.dataset.filter));
});

showCategory(window.localStorage.getItem("homepage-filter") || "highlight");
