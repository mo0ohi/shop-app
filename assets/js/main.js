import { fetchProducts } from "./api.js";
import { setupProducts } from "./products.js";
import { setupCart } from "./cart.js";
import { setupModal } from "./modal.js";


async function initShop() {

    const loadingMessage = document.getElementById("loading-message");
    const productsContainer = document.getElementById("products-container");

    loadingMessage.style.display = "block";

    try {

        const products = await fetchProducts();

        const shopLayout = document.querySelector(".shop-layout");

        // Setup Cart
        const cart = setupCart({
            cartCount: document.getElementById("cart-count"),
            cartTotal: document.getElementById("cart-total"),
            cartItems: document.getElementById("cart-items"),
            cartToggle: document.getElementById("cart-toggle"),
            shopLayout
        });

        // Setup Modal
        const modal = setupModal({
            modal: document.getElementById("product-modal"),
            modalBody: document.getElementById("modal-body"),
            closeModal: document.getElementById("close-modal")
        });

        // Setup Products
        setupProducts({
            products,
            container: productsContainer,
            searchInput: document.getElementById("search-input"),
            categoryFilter: document.getElementById("category-filter"),
            sortFilter: document.getElementById("sort-filter"),

            onViewDetails: modal.showProductDetails,
            onAddToCart: cart.addToCart
        });

    } catch (error) {

        console.error("Error:", error);

        productsContainer.innerHTML =
            "<p>Something went wrong. Please try again!</p>";

    } finally {

        loadingMessage.style.display = "none";

    }
}

initShop();
