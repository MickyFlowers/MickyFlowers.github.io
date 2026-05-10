const filters = document.querySelector("#filters");
const grid = document.querySelector(".grid");

function createLink(label, url) {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = url;
  if (url.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
}

function createItem(sectionId, item) {
  const article = document.createElement("article");
  article.className = `list-item publication ${sectionId}`;
  article.id = item.id;

  if (item.image) {
    const thumbnail = document.createElement("a");
    thumbnail.className = "thumbnail";
    thumbnail.href = item.url || `#${item.id}`;
    thumbnail.setAttribute("aria-label", item.title);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.imageAlt || "";
    thumbnail.append(image);
    article.append(thumbnail);
  } else {
    article.classList.add("no-thumbnail");
  }

  const description = document.createElement("div");
  description.className = "project-description";

  const title = document.createElement("h3");
  title.append(createLink(item.title, item.url || `#${item.id}`));

  const meta = document.createElement("p");
  if (item.meta) {
    const metaText = document.createElement("span");
    metaText.textContent = item.meta;
    meta.append(metaText, document.createElement("br"));
  }
  if (item.date) {
    const date = document.createElement("i");
    date.textContent = item.date;
    meta.append(date, document.createElement("br"));
  }
  meta.append(item.description);

  if (item.links && item.links.length > 0) {
    meta.append(document.createElement("br"));
    item.links.forEach((entry, index) => {
      if (index > 0) {
        meta.append(" / ");
      }
      meta.append(createLink(entry.label, entry.url));
    });
  }

  description.append(title, meta);
  article.append(description);
  return article;
}

function createPdfPreview(section) {
  const article = document.createElement("article");
  article.className = `list-item publication no-thumbnail ${section.id}`;

  const description = document.createElement("div");
  description.className = "project-description";

  const title = document.createElement("h3");
  title.textContent = section.title || section.label;

  const summary = document.createElement("p");
  summary.textContent = section.description || "";

  const actions = document.createElement("p");
  actions.className = "pdf-actions";
  actions.append(createLink("Open PDF", section.pdf), " / ", createLink("Download", section.pdf));

  const frame = document.createElement("iframe");
  frame.className = "pdf-frame";
  frame.src = section.pdf;
  frame.title = section.title || "CV preview";

  description.append(title, summary, actions, frame);
  article.append(description);
  return article;
}

function showCategory(category) {
  const buttons = Array.from(filters.querySelectorAll("[data-filter]"));
  const availableCategories = buttons.map((button) => button.dataset.filter);
  const activeCategory = availableCategories.includes(category) ? category : availableCategories[0];

  buttons.forEach((button) => {
    button.classList.toggle("is-checked", button.dataset.filter === activeCategory);
  });

  grid.querySelectorAll(".list-item").forEach((item) => {
    item.hidden = !item.classList.contains(activeCategory);
  });

  window.localStorage.setItem("homepage-filter", activeCategory);
}

function renderSite(data) {
  filters.replaceChildren();
  grid.replaceChildren();

  data.sections.forEach((section, index) => {
    const button = document.createElement("button");
    button.className = `button${index === 0 ? " is-checked" : ""}`;
    button.dataset.filter = section.id;
    button.textContent = section.label;
    button.addEventListener("click", () => showCategory(section.id));
    filters.append(button);

    if (section.pdf) {
      grid.append(createPdfPreview(section));
    } else {
      section.items.forEach((item) => {
        grid.append(createItem(section.id, item));
      });
    }
  });

  showCategory(window.localStorage.getItem("homepage-filter") || data.sections[0].id);
}

fetch("data/site.json?v=20260510-data")
  .then((response) => response.json())
  .then(renderSite)
  .catch(() => {
    grid.textContent = "Unable to load site content.";
  });
