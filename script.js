const introText = document.querySelector("#intro-text");
const introImage = document.querySelector("#intro-image");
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

function createParagraph(text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  return paragraph;
}

function renderProfile(profile) {
  document.title = profile.name;

  const heading = document.createElement("h1");
  heading.id = "name";
  heading.textContent = profile.name;
  introText.append(heading);

  profile.paragraphs.forEach((paragraph) => {
    introText.append(createParagraph(paragraph));
  });

  const links = document.createElement("p");
  links.className = "links";
  profile.links.forEach((entry) => {
    links.append(createLink(entry.label, entry.url));
  });
  introText.append(links);

  const image = document.createElement("img");
  image.src = profile.image;
  image.alt = profile.imageAlt;
  introImage.append(image);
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
    meta.append(item.meta, document.createElement("br"));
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

function createCvSection(section) {
  const article = document.createElement("article");
  article.className = `list-item publication no-thumbnail ${section.id}`;

  const description = document.createElement("div");
  description.className = "project-description";

  const title = document.createElement("h3");
  title.textContent = section.title || section.label;

  const summary = document.createElement("p");
  summary.textContent = section.description || "";

  const actions = document.createElement("p");
  actions.className = "cv-actions";
  actions.append(createLink("Open PDF", section.pdf), " / ", createLink("Download", section.pdf));

  const pages = document.createElement("div");
  pages.className = "cv-pages";
  section.pages.forEach((page, index) => {
    const figure = document.createElement("figure");
    figure.className = "cv-page";

    const image = document.createElement("img");
    image.src = page.image;
    image.alt = page.alt || `CV page ${index + 1}`;

    const caption = document.createElement("figcaption");
    caption.textContent = `Page ${index + 1}`;

    figure.append(image, caption);
    pages.append(figure);
  });

  description.append(title, summary, actions, pages);
  article.append(description);
  return article;
}

function createCatSection(section) {
  const article = document.createElement("article");
  article.className = `list-item publication no-thumbnail ${section.id}`;

  const description = document.createElement("div");
  description.className = "project-description";

  const title = document.createElement("h3");
  title.textContent = section.title;

  const intro = document.createElement("p");
  intro.textContent = section.description;

  const facts = document.createElement("dl");
  facts.className = "cat-facts";
  section.facts.forEach((fact) => {
    const term = document.createElement("dt");
    term.textContent = fact.label;
    const detail = document.createElement("dd");
    detail.textContent = fact.value;
    facts.append(term, detail);
  });

  const gallery = document.createElement("div");
  gallery.className = "cat-gallery";
  section.photos.forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "cat-photo";

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.alt;

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;

    figure.append(image, caption);
    gallery.append(figure);
  });

  description.append(title, intro, facts, gallery);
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

function renderSection(section, index) {
  const button = document.createElement("button");
  button.className = `button${index === 0 ? " is-checked" : ""}`;
  button.dataset.filter = section.id;
  button.textContent = section.label;
  button.addEventListener("click", () => showCategory(section.id));
  filters.append(button);

  if (section.pages) {
    grid.append(createCvSection(section));
    return;
  }

  if (section.photos) {
    grid.append(createCatSection(section));
    return;
  }

  section.items.forEach((item) => {
    grid.append(createItem(section.id, item));
  });
}

function renderSite(profile, sections) {
  introText.replaceChildren();
  introImage.replaceChildren();
  filters.replaceChildren();
  grid.replaceChildren();

  renderProfile(profile);
  sections.forEach(renderSection);
  const requestedSection = new URLSearchParams(window.location.search).get("section");
  showCategory(requestedSection || window.localStorage.getItem("homepage-filter") || sections[0].id);
}

Promise.all([
  fetch("data/profile.json?v=20260510-cat").then((response) => response.json()),
  fetch("data/projects.json?v=20260510-cat").then((response) => response.json()),
  fetch("data/awards.json?v=20260510-cat").then((response) => response.json()),
  fetch("data/cats.json?v=20260510-cat").then((response) => response.json()),
  fetch("data/cv.json?v=20260510-cat").then((response) => response.json()),
])
  .then(([profile, projects, awards, cats, cv]) => renderSite(profile, [projects, awards, cats, cv]))
  .catch(() => {
    grid.textContent = "Unable to load site content.";
  });
