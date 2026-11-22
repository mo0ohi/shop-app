async function getProducts() {
    
    const loadingMessage = document.getElementById("loading-message");
    try {

    loadingMessage.style.display = "block";

    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
    throw new Error("Failed to fetch products!");
    }

    const products = await response.json();

    loadingMessage.style.display = "none";

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const container = document.getElementById("products-container");

    const searchInput = document.getElementById("search-input");

    const categoryFilter = document.getElementById("category-filter");

    const sortFilter = document.getElementById("sort-filter");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const shopLayout = document.querySelector(".shop-layout");
    const cartSidebar = document.querySelector(".cart-sidebar");

    const cartToggle = document.getElementById("cart-toggle");
    const headerCartCount = document.getElementById("header-cart-count");

    const categories = [...new Set(products.map(function(product) {
    return product.category;
}))];

categories.forEach(function(category) {
    categoryFilter.innerHTML += `
        <option value="${category}">${category}</option>
    `;
});

    function renderProducts(productsToShow) {

    const productCards = productsToShow.map(function(product) {
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p class="price">$${product.price}</p>
                <p class="rating">
                    ⭐ ${product.rating.rate} (${product.rating.count} reviews)
                </p>
                <button class="view-details-btn" data-id="${product.id}">
                    View Details
                </button>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;
    });

    container.innerHTML = productCards.length
        ? productCards.join("")
        : "<p>No products found!</p>";
}

function applyFilters() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {

    const matchesSearch =
        product.title.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

    const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

    return matchesSearch && matchesCategory;

});

// Sorting products
const sortedProducts = [...filteredProducts];

if (sortFilter.value === "price-low") {

    sortedProducts.sort(function(a, b) {
        return a.price - b.price;
    });

} else if (sortFilter.value === "price-high") {

    sortedProducts.sort(function(a, b) {
        return b.price - a.price;
    });

} else if (sortFilter.value === "rating") {

    sortedProducts.sort(function(a, b) {
        return b.rating.rate - a.rating.rate;
    });

}

renderProducts(sortedProducts);
} 

function updateCartCount() {
    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = `Cart: ${totalItems}`;
    headerCartCount.textContent = totalItems;
    cartToggle.addEventListener("click", function() {
    shopLayout.classList.toggle("cart-open");
});
}

function updateCartTotal() {
    const totalPrice = cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    cartTotal.textContent = `Total: $${totalPrice.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
} 

function renderCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "<h3>Shopping Cart</h3>";
    if (cart.length === 0) {
    cartItems.innerHTML += "<p>Your cart is empty.</p>";
    return;
    }
    cart.forEach(function(item) {
        cartItems.innerHTML += `
             <div class="cart-item">

                 <img src="${item.image}"
                     alt="${item.title}"
                     class="cart-product-image">

                 <div class="cart-product-info">
                     <h4>${item.title}</h4>

                     <p>Price: $${item.price}</p>

                 <div class="quantity-controls">

                     <button class="decrease-quantity" data-id="${item.id}">
                           −
                     </button>

                     <span>${item.quantity}</span>

                     <button class="increase-quantity" data-id="${item.id}">
                          +
                     </button>

                 </div>

                     <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>

                     <button class="remove-from-cart-btn" data-id="${item.id}">
                         Remove
                     </button>
                 </div>

                 </div>
        `;
    });
}

categoryFilter.addEventListener("change", function() {
    console.log("Selected category:", categoryFilter.value);
});  

renderProducts(products);

searchInput.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters); 

sortFilter.addEventListener("change", applyFilters);


// Get modal elements
const modal = document.getElementById("product-modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("close-modal");

// Handle product button clicks
container.addEventListener("click", function(event) {

    if (event.target.classList.contains("view-details-btn")) {

        const productId = Number(event.target.dataset.id);

        const selectedProduct = products.find(function(product) {
            return product.id === productId;
        });

        modalBody.innerHTML = `
            <img src="${selectedProduct.image}" alt="${selectedProduct.title}">

            <h2>${selectedProduct.title}</h2>

            <p><strong>Price:</strong> $${selectedProduct.price}</p>

            <p><strong>Category:</strong> ${selectedProduct.category}</p>

            <p><strong>Description:</strong> ${selectedProduct.description}</p>

            <p><strong>Rating:</strong> ⭐ ${selectedProduct.rating.rate}</p>

            <p><strong>Reviews:</strong> ${selectedProduct.rating.count}</p>
        `;

        modal.style.display = "flex";
    }
    if (event.target.classList.contains("add-to-cart-btn")) {

    const productId = Number(event.target.dataset.id);

    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

     const existingProduct = cart.find(function(item) {
    return item.id === productId;
});

    if (existingProduct) {

            existingProduct.quantity++;

    } else {

            cart.push({
               ...selectedProduct,
             quantity: 1
             });

    }
     updateCartCount();
     updateCartTotal();
     renderCart();
     saveCart();
     shopLayout.classList.add("cart-open");

     console.log("Cart:", cart);
    }
});

const cartItems = document.getElementById("cart-items");


cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const selectedItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (button.classList.contains("remove-from-cart-btn")) {

        cart = cart.filter(function(item) {
            return item.id !== productId;
        });

    } else if (button.classList.contains("increase-quantity")) {

        selectedItem.quantity++;

    } else if (button.classList.contains("decrease-quantity")) {

        selectedItem.quantity--;

        if (selectedItem.quantity <= 0) {
            cart = cart.filter(function(item) {
                return item.id !== productId;
            });
        }

    } else {
        return;
    }

    updateCartCount();
    updateCartTotal();
    renderCart();
    saveCart();

});


// Load saved cart when the page starts
updateCartCount();
updateCartTotal();
renderCart();

if (cart.length > 0) {
    shopLayout.classList.add("cart-open");
}

// Close modal
closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Close modal when clicking outside
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
//Close modal when clicking Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});

} catch (error) {

    console.error("Error:", error);

    document.getElementById("products-container").innerHTML =
        "<p>Something went wrong. Please try again!</p>";

} finally {

    loadingMessage.style.display = "none";

}
}

getProducts();