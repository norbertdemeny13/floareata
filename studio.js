const nav = document.querySelector(".nav");
function paintNav() {
  if (!nav) return;
  const overHero = document.querySelector(".hero") && window.scrollY <= 40;
  nav.classList.toggle("solid", !overHero);
}
paintNav();
window.addEventListener("scroll", paintNav, { passive: true });

const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => links.classList.toggle("open"));
}

const quotes = [
  {
    text: "Floarea Ta was the one taking care of the decor for our wedding and they were amazing! Loved our interaction and their openness when it came to match our ideas. Thank you, ladies!",
    name: "Gliguta Monica · acum un an"
  },
  {
    text: "We have no regrets we picked them for all the arrangements for our wedding. They understood exactly what we wanted and it turned out exactly as we dreamed of.",
    name: "Oana Grebles · acum 2 ani"
  },
  {
    text: "The most amazing women in flower art, who have put their creative efforts and lovely energy into the important moments of my life.",
    name: "Agnes Dénes / Vincze · acum un an"
  },
  {
    text: "I’ve lost count of how many times I’ve ordered from Floarea Ta, and honestly? They’ve nailed it every single time. The flowers are always fresh, and the arrangements have personality.",
    name: "Arany Mák · acum un an"
  }
];
const quoteEl = document.querySelector(".quote-box blockquote");
const citeEl = document.querySelector(".quote-box cite");
let index = 0;
function showQuote(next) {
  index = (next + quotes.length) % quotes.length;
  const item = quotes[index];
  if (quoteEl) quoteEl.textContent = "« " + item.text + " »";
  if (citeEl) citeEl.textContent = item.name;
}
document.querySelectorAll("[data-quote]").forEach((button) => {
  button.addEventListener("click", () => showQuote(index + Number(button.dataset.quote)));
});
showQuote(0);
