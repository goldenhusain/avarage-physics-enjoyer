const menuButton = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const pageViews = [...document.querySelectorAll(".page-view")];
const pageIds = new Set(pageViews.map(view => view.dataset.page));

function showPage(page, updateHistory = true) {
  const nextPage = pageIds.has(page) ? page : "home";
  pageViews.forEach(view => {
    const active = view.dataset.page === nextPage;
    view.hidden = !active;
    view.classList.toggle("active", active);
  });
  document.body.dataset.page = nextPage;
  if (updateHistory) {
    const hash = nextPage === "home" ? "#home" : `#${nextPage}`;
    if (location.hash !== hash) history.pushState({ page: nextPage }, "", hash);
  }
  nav?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function pageFromHash() {
  const hash = location.hash.slice(1) || "home";
  const target = document.getElementById(hash);
  return target?.closest(".page-view")?.dataset.page || (pageIds.has(hash) ? hash : "home");
}

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const hash = link.getAttribute("href").slice(1);
    const target = document.getElementById(hash);
    const page = target?.closest(".page-view")?.dataset.page || (pageIds.has(hash) ? hash : null);
    if (!page) return;
    event.preventDefault();
    showPage(page);
  });
});

window.addEventListener("popstate", () => showPage(pageFromHash(), false));
window.addEventListener("hashchange", () => showPage(pageFromHash(), false));
showPage(pageFromHash(), false);

async function loadNotes() {
  const grid = document.querySelector("#notes-grid");
  try {
    const response = await fetch("notes.json");
    if (!response.ok) throw new Error("notes.json unavailable");
    const notes = await response.json();
    if (!Array.isArray(notes) || notes.length === 0) return;
    grid.innerHTML = "";
    notes.forEach((note, index) => {
      const article = document.createElement("article");
      article.className = "note-card";
      article.dataset.category = note.category || "Other";
      const safeTitle = String(note.title || "Untitled note");
      const safeDescription = String(note.description || "");
      const safeCategory = String(note.category || "Other");
      const href = String(note.file || "");
      article.innerHTML = `<div class="card-top"><span class="tag"></span><span>${String(index + 1).padStart(2,"0")}</span></div><h3></h3><p></p><a target="_blank" rel="noopener">Open note ↗</a>`;
      article.querySelector(".tag").textContent = safeCategory.toUpperCase();
      article.querySelector("h3").textContent = safeTitle;
      article.querySelector("p").textContent = safeDescription;
      const link = article.querySelector("a");
      if (href) { link.href = href; } else { link.removeAttribute("href"); link.textContent = "File link missing"; }
      grid.appendChild(article);
    });
    document.querySelectorAll(".filter").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
        const filter = button.dataset.filter;
        grid.querySelectorAll(".note-card").forEach(card => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
      });
    });
  } catch (error) {
    console.info("Showing starter archive until notes.json is available.", error);
  }
}
loadNotes();

async function loadResources() {
  const grid = document.querySelector("#resources-grid");
  if (!grid) return;
  try {
    const response = await fetch("resources.json");
    if (!response.ok) throw new Error("resources.json unavailable");
    const resources = await response.json();
    if (!Array.isArray(resources) || resources.length === 0) return;

    grid.innerHTML = "";
    grid.classList.add("subject-grid");

    resources.forEach((group, index) => {
      const card = document.createElement("article");
      card.className = "subject-card";

      const toggle = document.createElement("button");
      toggle.className = "subject-toggle";
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "false");

      const top = document.createElement("span");
      top.className = "subject-card-top";
      const number = document.createElement("span");
      number.className = "subject-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const count = document.createElement("span");
      count.className = "subject-count";
      const items = Array.isArray(group.items) ? group.items : [];
      count.textContent = `${items.length} ${items.length === 1 ? "resource" : "resources"}`;
      top.append(number, count);

      const title = document.createElement("span");
      title.className = "subject-title";
      title.textContent = group.subject || "Other resources";
      const description = document.createElement("span");
      description.className = "subject-description";
      description.textContent = group.description || "Playlists, books and useful material for this subject.";
      const action = document.createElement("span");
      action.className = "subject-action";
      action.innerHTML = '<span class="subject-action-label">Explore resources</span><span class="subject-chevron" aria-hidden="true">＋</span>';
      toggle.append(top, title, description, action);

      const panel = document.createElement("div");
      panel.className = "subject-panel";
      panel.hidden = true;
      const list = document.createElement("div");
      list.className = "resource-list";

      items.forEach(item => {
        const row = document.createElement(item.url ? "a" : "div");
        row.className = item.url ? "resource-item resource-item-link" : "resource-item";
        if (item.url) {
          row.href = item.url;
          row.target = "_blank";
          row.rel = "noopener noreferrer";
          row.setAttribute("aria-label", `Open ${item.title || "resource"}`);
        }
        const details = document.createElement("div");
        details.className = "resource-details";
        const name = document.createElement("h4");
        name.textContent = item.title || "Untitled resource";
        const meta = document.createElement("span");
        meta.className = "resource-meta";
        meta.textContent = [item.type, item.source, item.language].filter(Boolean).join(" · ");
        const note = document.createElement("p");
        note.textContent = item.note || "";
        details.append(name, meta, note);
        row.append(details);
        list.append(row);
      });
      panel.append(list);

      toggle.addEventListener("click", () => {
        const willOpen = panel.hidden;
        grid.querySelectorAll(".subject-card").forEach(other => {
          other.classList.remove("is-open");
          const otherToggle = other.querySelector(".subject-toggle");
          const otherPanel = other.querySelector(".subject-panel");
          if (otherToggle) otherToggle.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.hidden = true;
        });
        if (willOpen) {
          card.classList.add("is-open");
          toggle.setAttribute("aria-expanded", "true");
          panel.hidden = false;
        }
      });

      card.append(toggle, panel);
      grid.append(card);
    });
  } catch (error) {
    console.info("Showing starter resources section until resources.json is available.", error);
  }
}
loadResources();
