async function getProducts() {
    const response = await fetch("https://fakestoreapi.com/products");

    const products = await response.json();

    const container = document.getElementById("products-container");

    const searchInput = document.getElementById("search-input");

    const categoryFilter = document.getElementById("category-filter");

    const sortFilter = document.getElementById("sort-filter");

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
});

// Close modal
closeModal.addEventListener("click", function() {
    modal.style.display = "none";
}); 

// Close modal when they click around
modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.style.display = "none";
    }

});
}

getProducts();