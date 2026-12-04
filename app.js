// Shared by both pages: product cards and scroll effects
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => n == null ? "Price on request" : SHOP.currency + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

function media(p) {
  return p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">`
    : `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${esc(p.name[0])}</div>`;
}
function productCard(p) {
  return `<article class="card">
    <div class="card-media">${media(p)}</div>
    <div class="card-body">
      <h3 class="card-title">${esc(p.name)}</h3>
      <span class="price">${money(p.price)}</span>
    </div></article>`;
}

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("visible"); io.unobserve(x.target); }
  }));
  $$(".reveal").forEach(el => io.observe(el));
}
$("#year").textContent = new Date().getFullYear();
