// ======= MENU (Optional if you use it) =======
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.add("show");
        overlay.classList.add("active");
    });
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        navLinks.classList.remove("show");
        overlay.classList.remove("active");
    });
}

if (overlay) {
    overlay.addEventListener("click", () => {
        navLinks.classList.remove("show");
        overlay.classList.remove("active");
    });
}

/* ===========================
      CART SYSTEM
=========================== */

// Select elements
const cartPanel = document.getElementById("cart-panel");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotal = document.getElementById("cart-total");
const closeCartBtn = document.getElementById("close-cart");
const cartIcon = document.getElementById("cart-icon");
const cartCountBubble = document.getElementById("cart-count");

let cart = []; // Stored items

/* ===========================
    OPEN / CLOSE CART
=========================== */
cartIcon.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
    cartPanel.classList.remove("open");
});

/* ===========================
    UPDATE CART COUNT
=========================== */
function updateCartBubble() {
    let qty = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartCountBubble.textContent = qty;

    // Show bubble only if > 0
    cartCountBubble.style.display = qty > 0 ? "flex" : "none";
}
cartIcon.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

/* ===========================
    ADD TO CART
=========================== */
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const title = button.dataset.title;
        const price = parseFloat(button.dataset.price);
        const img = button.dataset.img;

        const existingItem = cart.find(item => item.title === title);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                title,
                price,
                img,
                quantity: 1
            });
        }

        updateCartUI();
        cartPanel.classList.add("open"); // auto slide open
    });
});

/* ===========================
    REMOVE ITEM
=========================== */
function removeItem(title) {
    cart = cart.filter(item => item.title !== title);
    updateCartUI();
}

/* ===========================
    CHANGE QUANTITY
=========================== */
function changeQty(title, change) {
    const item = cart.find(i => i.title === title);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(title);
    }

    updateCartUI();
}

/* ===========================
    UPDATE CART HTML & TOTAL
=========================== */
function updateCartUI() {
    cartItemsContainer.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.classList.add("cart-item");

        row.innerHTML = `
            <img src="images/${item.img}" alt="">
            <div class="details">
                <h4>${item.title}</h4>
                <p>₦${item.price.toLocaleString()}</p>

                <div class="qty-box">
                    <button class="qty-btn" onclick="changeQty('${item.title}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty('${item.title}', 1)">+</button>
                </div>
            </div>

            <div class="remove-item" onclick="removeItem('${item.title}')">✖</div>
        `;

        cartItemsContainer.appendChild(row);
    });

    cartTotal.textContent = "₦" + total.toLocaleString();
    updateCartBubble();
}