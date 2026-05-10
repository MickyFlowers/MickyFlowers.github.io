const introText = document.querySelector("#intro-text");
const introImage = document.querySelector("#intro-image");
const filters = document.querySelector("#filters");
const grid = document.querySelector(".grid");

function fetchJson(path) {
  return fetch(`${path}?v=${Date.now()}`, { cache: "no-store" }).then((response) => response.json());
}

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

function appendLinkedText(parent, text, links = []) {
  const value = text || "";
  const entries = Array.isArray(links)
    ? links.filter((entry) => entry && entry.text && entry.url)
    : [];

  if (entries.length === 0) {
    parent.append(value);
    return;
  }

  let cursor = 0;
  while (cursor < value.length) {
    let nextMatch = null;

    entries.forEach((entry) => {
      const index = value.indexOf(entry.text, cursor);
      if (index === -1) {
        return;
      }

      if (
        !nextMatch ||
        index < nextMatch.index ||
        (index === nextMatch.index && entry.text.length > nextMatch.entry.text.length)
      ) {
        nextMatch = { entry, index };
      }
    });

    if (!nextMatch) {
      parent.append(value.slice(cursor));
      break;
    }

    if (nextMatch.index > cursor) {
      parent.append(value.slice(cursor, nextMatch.index));
    }

    parent.append(createLink(nextMatch.entry.text, nextMatch.entry.url));
    cursor = nextMatch.index + nextMatch.entry.text.length;
  }
}

function createParagraph(text, links) {
  const paragraph = document.createElement("p");
  appendLinkedText(paragraph, text, links);
  return paragraph;
}

function renderProfile(profile) {
  document.title = profile.name;

  const heading = document.createElement("h1");
  heading.id = "name";
  heading.textContent = profile.name;
  introText.append(heading);

  profile.paragraphs.forEach((paragraph) => {
    introText.append(createParagraph(paragraph, profile.paragraphLinks));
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

  if (item.meta) {
    const meta = document.createElement("p");
    meta.className = "project-meta";
    appendLinkedText(meta, item.meta, item.metaLinks);
    description.append(meta);
  }

  if (item.date) {
    const date = document.createElement("p");
    date.className = "project-date";
    date.textContent = item.date;
    description.append(date);
  }

  if (item.description) {
    const summary = document.createElement("p");
    summary.className = "project-summary";
    appendLinkedText(summary, item.description, item.descriptionLinks);
    description.append(summary);
  }

  if (item.links && item.links.length > 0) {
    const links = document.createElement("p");
    links.className = "project-links";
    item.links.forEach((entry, index) => {
      if (index > 0) {
        links.append(" / ");
      }
      links.append(createLink(entry.label, entry.url));
    });
    description.append(links);
  }

  description.prepend(title);
  article.append(description);
  return article;
}

function createCompactListSection(section) {
  const article = document.createElement("article");
  article.className = `list-item publication no-thumbnail ${section.id}`;

  const description = document.createElement("div");
  description.className = "project-description";

  const wrapper = document.createElement("div");
  wrapper.className = "experience-list";

  section.groups.forEach((group) => {
    const groupElement = document.createElement("section");
    groupElement.className = "experience-group";

    const groupTitle = document.createElement("h3");
    groupTitle.textContent = group.title;
    groupElement.append(groupTitle);

    group.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "experience-row";

      const date = document.createElement("p");
      date.className = "experience-date";
      date.textContent = item.date;

      const detail = document.createElement("div");
      detail.className = "experience-detail";

      const title = document.createElement("p");
      title.className = "experience-title";
      title.textContent = item.title;

      const meta = document.createElement("p");
      meta.className = "experience-meta";
      meta.textContent = item.meta;

      detail.append(title, meta);
      row.append(date, detail);
      groupElement.append(row);
    });

    wrapper.append(groupElement);
  });

  description.append(wrapper);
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

  const gallery = document.createElement("div");
  gallery.className = "cat-gallery";
  const pagination = document.createElement("div");
  pagination.className = "cat-pagination";

  const photos = section.photos || [];
  const pageSize = section.photoPageSize || 6;
  const pageCount = Math.max(1, Math.ceil(photos.length / pageSize));

  function renderPage(pageIndex) {
    const start = pageIndex * pageSize;
    const pagePhotos = photos.slice(start, start + pageSize);
    gallery.replaceChildren();

    pagePhotos.forEach((photo) => {
      const figure = document.createElement("figure");
      figure.className = "cat-photo";

      const image = document.createElement("img");
      image.src = photo.image;
      image.alt = photo.alt;

      figure.append(image);
      gallery.append(figure);
    });

    pagination.querySelectorAll("button").forEach((button, index) => {
      button.classList.toggle("is-checked", index === pageIndex);
    });
  }

  for (let index = 0; index < pageCount; index += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1);
    button.addEventListener("click", () => renderPage(index));
    pagination.append(button);
  }

  if (photos.length === 0) {
    const figure = document.createElement("figure");
    figure.className = "cat-photo";
    const caption = document.createElement("figcaption");
    caption.textContent = "Add photos to assets/cats, then regenerate data/cat-photos.json.";
    figure.append(caption);
    gallery.append(figure);
  } else {
    renderPage(0);
  }

  description.append(title, intro);
  if (photos.length > 0) {
    description.append(pagination);
  }
  description.append(gallery);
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

  if (section.photos) {
    grid.append(createCatSection(section));
    return;
  }

  if (section.layout === "compact-list") {
    grid.append(createCompactListSection(section));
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
  fetchJson("data/profile.json"),
  fetchJson("data/experience.json"),
  fetchJson("data/projects.json"),
  fetchJson("data/awards.json"),
  fetchJson("data/cats.json"),
  fetchJson("data/cat-photos.json"),
])
  .then(([profile, experience, projects, awards, cats, catPhotos]) => {
    renderSite(profile, [
      experience,
      projects,
      awards,
      {
        ...cats,
        photoPageSize: cats.photoPageSize || catPhotos.pageSize,
        photos: catPhotos.photos
      }
    ]);
  })
  .catch(() => {
    grid.textContent = "Unable to load site content.";
  });
