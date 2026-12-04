$("#featured-grid").innerHTML = PRODUCTS.filter(p => p.featured).map(productCard).join("");

$("#category-grid").innerHTML = [...new Set(PRODUCTS.map(p => p.category))].map(c => {
  const items = PRODUCTS.filter(p => p.category === c);
  return `<a class="category" href="shop.html?category=${encodeURIComponent(c)}">
    ${media(items[0])}
    <span class="category-label"><span class="category-name">${esc(c)}</span><span class="category-count">${items.length} item${items.length === 1 ? "" : "s"}</span></span></a>`;
}).join("");
