
export function setupProducts({
    products,
    container,
    searchInput,
    categoryFilter,
    sortFilter,
    onViewDetails,
    onAddToCart
}) {

    // Create category options
    const categories = [...new Set(
        products.map(product => product.category)
    )];

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    // Display products
    function renderProducts(productsToShow) {
        const productCards = productsToShow.map(product => `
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
        `);

        container.innerHTML = productCards.length
            ? productCards.join("")
            : "<p>No products found!</p>";
    }

    // Search, filter and sort products
    function applyFilters() {
        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;

        const filteredProducts = products.filter(product => {
            const matchesSearch =
                product.title.toLowerCase().includes(searchText) ||
                product.category.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        const sortedProducts = [...filteredProducts];

        if (sortFilter.value === "price-low") {
            sortedProducts.sort((a, b) => a.price - b.price);
        } else if (sortFilter.value === "price-high") {
            sortedProducts.sort((a, b) => b.price - a.price);
        } else if (sortFilter.value === "rating") {
            sortedProducts.sort((a, b) => b.rating.rate - a.rating.rate);
        }

        renderProducts(sortedProducts);
    }

    // Event listeners
    searchInput.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
    sortFilter.addEventListener("change", applyFilters);

    // Product buttons
    container.addEventListener("click", event => {
        const button = event.target.closest("button");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const selectedProduct = products.find(
            product => product.id === productId
        );

        if (!selectedProduct) return;

        if (button.classList.contains("view-details-btn")) {
            onViewDetails(selectedProduct);
        }

        if (button.classList.contains("add-to-cart-btn")) {
            onAddToCart(selectedProduct);
        }
    });

    renderProducts(products);
}
