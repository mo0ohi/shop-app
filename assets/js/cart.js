export function setupCart({
    cartCount,
    cartTotal,
    cartItems,
    cartToggle,
    shopLayout
}) {

    let cart = [];

    // Load cart from LocalStorage
    try {
        cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (!Array.isArray(cart)) {
            cart = [];
        }
    } catch {
        cart = [];
    }

    // Save cart
    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Update cart count and total
    function updateCartSummary() {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity, 0
        );

        const totalPrice = cart.reduce(
            (total, item) => total + item.price * item.quantity, 0
        );

        cartCount.textContent = `Cart: ${totalItems}`;

        document.getElementById("header-cart-count").textContent =
            totalItems;

        cartTotal.textContent = `Total: $${totalPrice.toFixed(2)}`;
    }

    // Display cart items
    function renderCart() {

        cartItems.innerHTML = "<h3>Shopping Cart</h3>";

        if (cart.length === 0) {
            cartItems.innerHTML += "<p>Your cart is empty.</p>";
            return;
        }

        cart.forEach(item => {

            cartItems.innerHTML += `
                <div class="cart-item">
                    <img
                        src="${item.image}"
                        alt="${item.title}"
                        class="cart-product-image"
                    >

                    <div class="cart-product-info">
                        <h4>${item.title}</h4>

                        <p>Price: $${item.price}</p>

                        <div class="quantity-controls">
                            <button
                                class="decrease-quantity"
                                data-id="${item.id}"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                class="increase-quantity"
                                data-id="${item.id}"
                            >+</button>
                        </div>

                        <p>
                            Subtotal:
                            $${(item.price * item.quantity).toFixed(2)}
                        </p>

                        <button
                            class="remove-from-cart-btn"
                            data-id="${item.id}"
                        >
                            Remove
                        </button>
                    </div>
                </div>
            `;
        });
    }

    // Refresh cart
    function refreshCart() {
        saveCart();
        updateCartSummary();
        renderCart();
    }

    // Add product to cart
    function addToCart(product) {

        const existingProduct = cart.find(
            item => item.id === product.id
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        refreshCart();

        shopLayout.classList.add("cart-open");
    }

    // Handle cart buttons
    cartItems.addEventListener("click", event => {

        const button = event.target.closest("button");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const selectedItem = cart.find(
            item => item.id === productId
        );

        if (!selectedItem) return;

        if (button.classList.contains("remove-from-cart-btn")) {

            cart = cart.filter(item => item.id !== productId);

        } else if (button.classList.contains("increase-quantity")) {

            selectedItem.quantity++;

        } else if (button.classList.contains("decrease-quantity")) {

            selectedItem.quantity--;

            if (selectedItem.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
            }

        } else {
            return;
        }

        refreshCart();
    });

    // Toggle cart panel
    cartToggle.addEventListener("click", () => {
        shopLayout.classList.toggle("cart-open");
    });

    // Initial cart setup
    updateCartSummary();
    renderCart();

    if (cart.length > 0) {
        shopLayout.classList.add("cart-open");
    }

    return { addToCart };
}