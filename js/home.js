document.addEventListener("DOMContentLoaded", () => {
    const featured = document.getElementById("featured-grid");
    featured.innerHTML = PRODUCTS
        .filter(p => p.featured)
        .slice(0, 4)
        .map(productCard)
        .join("");

    const cats = document.getElementById("category-grid");
    cats.innerHTML = CATEGORIES.map(cat => {
        const sample = PRODUCTS.find(p => p.category === cat);
        const count = PRODUCTS.filter(p => p.category === cat).length;
        return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>
    `;
    }).join("");

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(
            ".perks, #featured .section-head, #featured-grid .card, #category-grid .category, .about-banner"
        ).forEach((element, index) => {
            element.classList.add("scroll-reveal");
            if (element.matches(".card, .category")) {
                element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
            }
            revealObserver.observe(element);
        });
    }
});