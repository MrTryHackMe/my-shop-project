const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
const wanted = new URLSearchParams(location.search).get("category");
let active = categories.includes(wanted) ? wanted : "All";

function renderShop() {
  const q = $("#search").value.trim().toLowerCase();
  const sort = $("#sort").value;
  const list = PRODUCTS.filter(p =>
    (active === "All" || p.category === active) &&
    `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(q));
  if (sort === "price-asc") list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  else if (sort === "price-desc") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => b.featured - a.featured);

  $("#filters").innerHTML = categories.map(c =>
    `<button class="chip${c === active ? " active" : ""}" data-filter="${esc(c)}" aria-pressed="${c === active}">${esc(c)}</button>`).join("");
  $("#result-count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
  $("#product-grid").innerHTML = list.length ? list.map(productCard).join("")
    : `<p class="no-results">No products found. Try another search or filter.</p>`;
}
$("#filters").addEventListener("click", e => {
  const chip = e.target.closest("[data-filter]");
  if (chip) { active = chip.dataset.filter; renderShop(); }
});
$("#search").addEventListener("input", renderShop);
$("#sort").addEventListener("change", renderShop);
if (PRODUCTS.every(p => p.price == null)) $$('#sort option[value^="price"]').forEach(o => o.remove());
renderShop();
