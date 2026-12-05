const PRODUCTS = [
    { id: 1, name: "Space Buds Pro", category: "Audio", price: 59, hue: 142, featured: true, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80", description: "Immersive sound with active noise cancellation." },
    { id: 2, name: "Studio Wireless Headphones", category: "Audio", price: 89, hue: 155, featured: true, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", description: "Comfort-fit design and rich, balanced audio." },
    { id: 3, name: "Boom Mini Speaker", category: "Audio", price: 49, hue: 168, featured: false, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80", description: "Portable sound with all-day battery life." },
    { id: 4, name: "Open-Ear Flow", category: "Audio", price: 69, hue: 136, featured: false, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", description: "Stay aware and connected while you move." },
    { id: 5, name: "Watch Active 2", category: "Wearables", price: 79, hue: 150, featured: true, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", description: "Activity tracking and notifications at a glance." },
    { id: 6, name: "Fit Band Lite", category: "Wearables", price: 39, hue: 160, featured: false, image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=800&q=80", description: "A lightweight companion for your daily goals." },
    { id: 7, name: "Power Bank 20K", category: "Power", price: 45, hue: 145, featured: true, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", description: "High-capacity fast charging, wherever you go." },
    { id: 8, name: "Magnetic Wireless Charger", category: "Power", price: 35, hue: 174, featured: false, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", description: "Easy magnetic alignment for a simple top-up." },
    { id: 9, name: "Dash USB-C Charger", category: "Power", price: 25, hue: 130, featured: false, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80", description: "Compact fast charging for your everyday kit." },
    { id: 10, name: "Pocket Buds", category: "Audio", price: 29, hue: 155, featured: false, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80", description: "Clear calls and pocket-sized convenience." }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
    return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async">`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
    return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}