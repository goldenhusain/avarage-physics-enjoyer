const menuButton = document.querySelector(".menu");
const nav = document.querySelector("#nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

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