// ✅ Product Data
const products = {
  electronics: [
    { id: 1, name: "Smartphone", price: 14999, image: "https://placehold.co/200x150?text=Smartphone", desc: "High-performance smartphone with 6GB RAM" },
    { id: 2, name: "Laptop", price: 59999, image: "https://placehold.co/200x150?text=Laptop", desc: "15.6-inch laptop with 512GB SSD" },
    { id: 3, name: "Headphones", price: 1999, image: "https://placehold.co/200x150?text=Headphones", desc: "Noise-cancelling wireless headphones" },
  ],
  clothing: [
    { id: 4, name: "T-Shirt", price: 499, image: "https://placehold.co/200x150?text=T-Shirt", desc: "Comfortable cotton T-shirt" },
    { id: 5, name: "Jeans", price: 1299, image: "https://placehold.co/200x150?text=Jeans", desc: "Slim fit blue denim jeans" },
  ],
  accessories: [
    { id: 6, name: "Watch", price: 2999, image: "https://placehold.co/200x150?text=Watch", desc: "Stylish analog wristwatch" },
    { id: 7, name: "Backpack", price: 1499, image: "https://placehold.co/200x150?text=Backpack", desc: "Durable travel backpack" },
  ]
};

// ✅ Navigate to Category
function viewCategory(category) {
  localStorage.setItem('selectedCategory', category);
  window.location.href = 'category.html';
}

// ✅ Run after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  // ---------------- CATEGORY PAGE ----------------
  if (path.includes('category.html')) {
    const category = localStorage.getItem('selectedCategory');
    const title = document.getElementById('categoryTitle');
    const container = document.getElementById('productContainer');

    if (!container || !title) return; // Avoid null errors

    if (!category || !products[category]) {
      title.textContent = "No category selected.";
      return;
    }

    title.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    const items = products[category];

    function displayProducts(list) {
      container.innerHTML = "";
      list.forEach(p => {
        const div = document.createElement('div');
        div.className = "product-card";
        div.innerHTML = `
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="viewProduct(${p.id}, '${category}')">View Details</button>
        `;
        container.appendChild(div);
      });
    }

    window.filterProducts = function() {
      const filter = document.getElementById('priceFilter').value;
      let filtered = items;
      if (filter === "low") filtered = items.filter(p => p.price < 2000);
      else if (filter === "mid") filtered = items.filter(p => p.price >= 2000 && p.price <= 10000);
      else if (filter === "high") filtered = items.filter(p => p.price > 10000);
      displayProducts(filtered);
    };

    displayProducts(items);
  }

  // ---------------- PRODUCT DETAILS PAGE ----------------
  if (path.includes('product.html')) {
    const productId = parseInt(localStorage.getItem('productId'));
    const category = localStorage.getItem('productCategory');
    const container = document.getElementById('productDetails');
    if (!container || !products[category]) return;

    const product = products[category].find(p => p.id === productId);
    if (product) {
      container.innerHTML = `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <h2>${product.name}</h2>
          <p>${product.desc}</p>
          <h3>Price: ₹${product.price}</h3>
          <button onclick="alert('Added to cart!')">Add to Cart</button>
        </div>
      `;
    } else {
      container.innerHTML = "<p>Product not found.</p>";
    }
  }
});

// ✅ Product Detail Navigation
function viewProduct(id, category) {
  localStorage.setItem('productId', id);
  localStorage.setItem('productCategory', category);
  window.location.href = 'product.html';
}