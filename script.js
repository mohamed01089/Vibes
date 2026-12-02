/* ===== EDIT ME: SITE SETTINGS ===== */
const SITE = {
  name: "Daredevil",
  legacyUrl: "https://www.marvel.com/characters/daredevil-matthew-murdock",

  /* Add one image per section. Use a web address (https://...) or a file next to this
     page (for example "images/overview.jpg"). Leave "" to show the red placeholder. */
  images: {
    overview:     "https://comichub.blob.core.windows.net/high/b6a70751-5c51-4b5f-850e-1922177c378b.jpg",
    origin:       "https://m.media-amazon.com/images/I/917oi+fcwvL._SL1500_.jpg",
    powers:       "https://static0.srcdn.com/wordpress/wp-content/uploads/2025/05/daredevil-infected-by-fungus-marvel.jpg?q=49&fit=crop&w=825&dpr=2",
    hellsKitchen: "https://comicvine.gamespot.com/a/uploads/original/11/114513/2271942-jock_daredevil_reborn.jpg",
    villains:     "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1541047496i/830041.jpg"
  },
  /* Optional alt text for each picture */
  alts: {
    overview:     "Daredevil in his red suit",
    origin:       "Young Matt Murdock",
    powers:       "Daredevil sensing the city",
    hellsKitchen: "Daredevil above Hell's Kitchen"
  }
};

/* ===== Do not need to edit below ===== */
const HORNS = '<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 118C22 100 14 70 20 46 24 30 34 24 38 14c4 12 8 16 12 16s8-4 12-16c4 10 14 16 18 32 6 24-2 54-30 72z"/><path fill="#121212" d="M30 52c6-6 14-6 20 2 6-8 14-8 20-2-2 10-10 16-20 16S32 62 30 52z"/></svg>';

document.querySelectorAll("[data-site-name] span").forEach(el => el.textContent = SITE.name);
document.querySelectorAll("[data-legacy]").forEach(a => a.href = SITE.legacyUrl);
document.title = SITE.name;

document.querySelectorAll(".pic[data-image]").forEach(fig => {
  const key = fig.dataset.image, src = SITE.images[key];
  const ph = document.createElement("div");
  ph.className = "ph";
  ph.innerHTML = HORNS + "<span>Add your " + key.replace(/([A-Z])/g, " $1").toLowerCase() + " image<br>in SITE.images</span>";
  fig.prepend(ph);
  if (src) {
    const img = new Image();
    img.alt = SITE.alts[key] || "";
    img.loading = "lazy";
    img.onload = () => fig.classList.add("has-img");
    img.onerror = () => img.remove();
    img.src = src;
    fig.prepend(img);
  }
});

/* highlight the nav pill of the section in view */
const pills = [...document.querySelectorAll(".links .pill:not(.cta)")];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) pills.forEach(p => p.classList.toggle("active", p.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => io.observe(s));
