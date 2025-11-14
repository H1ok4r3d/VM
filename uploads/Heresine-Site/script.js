// =====================
// Variables globales
// =====================
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// =====================
// Gestion du panier
// =====================
function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} ajouté au panier !`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    if (document.getElementById("cartContainer")) updateCartPage();
}

function updateCartCount() {
    const countElem = document.getElementById("cartCount");
    if (countElem) countElem.textContent = cart.length;
}

// =====================
// Affichage du panier (cart.html)
// =====================
function updateCartPage() {
    const container = document.getElementById("cartContainer");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <p>Votre panier est vide.</p>
            <a href="products.html" class="cta-button">Continuer vos achats</a>
        `;
    } else {
        let total = 0;
        container.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="product-card">
                    <div class="product-image">${item.image}</div>
                    <div class="product-info">
                        <h3>${item.name}</h3>
                        <p class="product-price">${item.price.toFixed(2)} €</p>
                        <button onclick="removeFromCart(${index})" class="add-to-cart" style="background:red;">Retirer</button>
                    </div>
                </div>
            `;
        }).join('') + `
            <h2>Total : ${total.toFixed(2)} €</h2>
            <a href="checkout.html" class="cta-button">Procéder au paiement</a>
        `;
    }
}

// =====================
// Menu mobile
// =====================
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// =====================
// Cookie banner
// =====================
function showCookieBanner() {
    const banner = document.getElementById("cookieBanner");
    if (!sessionStorage.getItem("cookiesAccepted") && banner) {
        banner.classList.add("show");
    }
}

function acceptCookies() {
    sessionStorage.setItem("cookiesAccepted", "true");
    document.getElementById("cookieBanner").classList.remove("show");
}

function declineCookies() {
    sessionStorage.setItem("cookiesAccepted", "false");
    document.getElementById("cookieBanner").classList.remove("show");
}

// =====================
// Initialisation
// =====================
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    showCookieBanner();
    if (document.getElementById("cartContainer")) updateCartPage();
});
