/* ======================================================
      RENDER SEMUA TAG (ALL TAGS SECTION)
   ====================================================== */
function renderAllTags() {
  const div = document.getElementById("allTags");
  if (!div) return;

  const all = [];
  konten.forEach(item => {
    if (item.tags) all.push(...item.tags);
  });

  const unique = [...new Set(all)];

  div.innerHTML = `
    <div class="tag-title">TAGS</div>
    <div class="tag-cloud">
      ${unique.map(t => `
        <span class="tag" onclick="filterByTag('${t}')">${t}</span>
      `).join("")}
    </div>
  `;
}

/* ======================================================
      BUAT CARD HTML (DIPAKAI DI RENDER & SEARCH)
   ====================================================== */
function createCardHTML(item) {
  return `
    <a href="${item.link}">
      <img src="${item.image}" alt="${item.title}">
      <h2>${item.title}</h2>
    </a>

    <div class="tags">
      ${item.tags ?
        item.tags.map(t => `<span class="tag" onclick="filterByTag('${t}')">${t}</span>`).join("")
        : ""
      }
    </div>
  `;
}

/* ======================================================
      FILTER KONTEN DARI KLIK TAG
   ====================================================== */
function filterByTag(tag) {
  const filtered = konten.filter(item =>
    item.tags && item.tags.includes(tag)
  );

  const list = document.getElementById("contentList");
  list.innerHTML = "";

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = createCardHTML(item);
    list.appendChild(card);
  });

  document.getElementById("pagination").style.display = "none";
}

/* ======================================================
      SEARCH BAR (SUPPORT TAG)
   ====================================================== */
function searchContent() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  const filtered = konten.filter(item =>
    item.title.toLowerCase().includes(query) ||
    (item.tags && item.tags.some(t => t.toLowerCase().includes(query)))
  );

  const list = document.getElementById("contentList");
  list.innerHTML = "";

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = createCardHTML(item);
    list.appendChild(card);
  });

  document.getElementById("pagination").style.display = "none";
}

/* ======================================================
      PANGGIL SAAT HALAMAN DIBUKA
   ====================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderAllTags();
});