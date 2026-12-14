export function setupModal({ modal, modalBody, closeModal }) {

    function showProductDetails(product) {
        modalBody.innerHTML = `
            <img src="${product.image}" alt="${product.title}">

            <h2>${product.title}</h2>

            <p><strong>Price:</strong> $${product.price}</p>

            <p><strong>Category:</strong> ${product.category}</p>

            <p>${product.description}</p>

            <p>
                ⭐ ${product.rating.rate}
                (${product.rating.count} reviews)
            </p>
        `;

        modal.style.display = "flex";
    }

    function hideModal() {
        modal.style.display = "none";
    }

    // Close button
    closeModal.addEventListener("click", hideModal);

    // Close when clicking outside the modal content
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            hideModal();
        }
    });

    // Close with Escape key
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            hideModal();
        }
    });

    return { showProductDetails };
}